import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const openApiDir = path.join(rootDir, "contracts", "openapi");
const outDir = path.join(rootDir, "src", "lib", "api", "generated");

fs.mkdirSync(outDir, { recursive: true });

const yamlFiles = fs
  .readdirSync(openApiDir)
  .filter((file) => file.endsWith(".yaml") || file.endsWith(".yml"))
  .sort();

if (yamlFiles.length === 0) {
  throw new Error(`No OpenAPI spec files found in ${openApiDir}`);
}

const cliPath = path.join(
  rootDir,
  "node_modules",
  "openapi-typescript",
  "bin",
  "cli.js"
);

const exportsList = [];

for (const file of yamlFiles) {
  const baseName = file.replace(/\.ya?ml$/i, "");
  const outName = `${baseName}.ts`;
  const inputPath = path.join(openApiDir, file);
  const outputPath = path.join(outDir, outName);

  console.log(`Generating types for ${file} -> ${path.relative(rootDir, outputPath)}`);
  execFileSync(process.execPath, [cliPath, inputPath, "-o", outputPath], {
    stdio: "inherit",
  });

  const safeIdent = baseName.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  exportsList.push(`export type * as ${safeIdent} from "./${baseName}";`);
}

const indexHeader = [
  "/* eslint-disable */",
  "// Auto-generated from contracts/openapi/*.yaml (rule F-19). Do not edit by hand.",
  "",
  ...exportsList,
  "",
].join("\n");

fs.writeFileSync(path.join(outDir, "index.ts"), indexHeader, "utf8");
console.log("OpenAPI type generation complete.");
