import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "generated" && fullPath.includes(path.join("lib", "api"))) {
        continue;
      }
      results.push(...walkFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

const files = walkFiles(srcDir);
const violations = [];

function report(rule, filePath, message) {
  const rel = path.relative(rootDir, filePath).replaceAll("\\", "/");
  violations.push(`[${rule}] ${rel}: ${message}`);
}

// 1. Verify tokens.css disables built-in Tailwind colors (F-4)
const tokensPath = path.join(srcDir, "styles", "tokens.css");
if (!fs.existsSync(tokensPath)) {
  violations.push("[F-4] Missing src/styles/tokens.css");
} else {
  const tokensCss = fs.readFileSync(tokensPath, "utf8");
  if (!tokensCss.includes("--color-*: initial")) {
    report("F-4", tokensPath, "Missing '--color-*: initial;' inside @theme.");
  }
}

const codeFiles = files.filter((f) => /\.(ts|tsx|css)$/.test(f));

const hexRegex = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const arbitraryBracketRegex = /\b[a-z-]+-\[[^\]]+\]/g;

for (const file of codeFiles) {
  const rel = path.relative(srcDir, file).replaceAll("\\", "/");
  const content = fs.readFileSync(file, "utf8");
  const isTokens = rel === "styles/tokens.css";

  // 2. No color literals outside tokens.css (F-1, F-4)
  if (!isTokens) {
    const hexMatches = content.match(hexRegex);
    if (hexMatches) {
      report(
        "F-1/F-4",
        file,
        `Hardcoded hex color(s) found (${hexMatches.join(", ")}). Use tokens.css.`
      );
    }

    // 3. No Tailwind square-bracket arbitrary values (F-7)
    if (/\.(ts|tsx)$/.test(file)) {
      const bracketMatches = content.match(arbitraryBracketRegex);
      if (bracketMatches) {
        report(
          "F-7",
          file,
          `Arbitrary Tailwind bracket value(s) found (${bracketMatches.join(", ")}).`
        );
      }
    }
  }

  // 4. Cross-feature isolation (F-17)
  const featureMatch = rel.match(/^features\/([^/]+)\//);
  if (featureMatch) {
    const currentFeature = featureMatch[1];
    const importRegex = /from\s+["']@\/features\/([^/"']+)/g;
    let m;
    while ((m = importRegex.exec(content)) !== null) {
      if (m[1] !== currentFeature) {
        report(
          "F-17",
          file,
          `Feature "${currentFeature}" imports from feature "${m[1]}". Move shared code to components/shared or lib.`
        );
      }
    }
  }

  // 5. No raw <button or <input outside components/ui/ (F-11)
  if (/^(app|features|components\/shared|components\/layouts)\//.test(rel) && file.endsWith(".tsx")) {
    if (/<(button|input)\b/.test(content)) {
      report(
        "F-11",
        file,
        "Raw <button> or <input> outside components/ui. Use components/ui instead."
      );
    }
  }

  // 6. No dangerouslySetInnerHTML or console.log (F-29, F-37)
  if (/\.(ts|tsx)$/.test(file)) {
    if (content.includes("dangerouslySetInnerHTML")) {
      report("F-37", file, "dangerouslySetInnerHTML is forbidden.");
    }
    if (/\bconsole\.log\s*\(/.test(content)) {
      report("F-29", file, "Forgotten console.log() found.");
    }
  }
}

if (violations.length > 0) {
  console.error("Frontend standards check failed:\n" + violations.join("\n"));
  process.exit(1);
}

console.log(`Standards check passed (${codeFiles.length} files scanned).`);
