/**
 * Contract-matched sample data for catalog-service (rules F-21, Q-6).
 * Used only during local design review while the gateway (ISS-019) does not
 * route catalog requests. Shapes match contracts/openapi/catalog-service.yaml.
 */
import { limits } from "@/config/limits";
import type { components } from "@/lib/api/generated/catalog-service";

type CategoryListResponse = components["schemas"]["CategoryListResponse"];
type CategoryResponse = components["schemas"]["CategoryResponse"];
type PageResponseV1ProductResponse = components["schemas"]["PageResponseV1ProductResponse"];
type V1ProductResponse = components["schemas"]["V1ProductResponse"];
type V1ProductDetailResponse = components["schemas"]["V1ProductDetailResponse"];

interface MockProductQuery {
  search?: string | undefined;
  category?: string | undefined;
  subcategory?: string | undefined;
  storeId?: string | undefined;
  location?: string | undefined;
  collection?: string | undefined;
  priceMin?: number | undefined;
  priceMax?: number | undefined;
  sort?: string | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}

const usd = (amount: string) => ({ amount, currency: "USD" });

const sampleCategories: CategoryResponse[] = [
  {
    name: "Weaving",
    slug: "weaving",
    productCount: 6,
    subcategories: [
      { name: "Silk", slug: "silk", productCount: 4 },
      { name: "Cotton", slug: "cotton", productCount: 2 },
    ],
  },
  {
    name: "Ceramics",
    slug: "ceramics",
    productCount: 3,
    subcategories: [
      { name: "Stoneware", slug: "stoneware", productCount: 1 },
      { name: "Glazed", slug: "glazed", productCount: 2 },
    ],
  },
  {
    name: "Woodcarving",
    slug: "woodcarving",
    productCount: 3,
    subcategories: [
      { name: "Statues", slug: "statues", productCount: 2 },
      { name: "Homeware", slug: "homeware", productCount: 1 },
    ],
  },
  {
    name: "Leather",
    slug: "leather",
    productCount: 3,
    subcategories: [
      { name: "Bags", slug: "bags", productCount: 1 },
      { name: "Wallets", slug: "wallets", productCount: 2 },
    ],
  },
  {
    name: "Silver",
    slug: "silver",
    productCount: 3,
    subcategories: [{ name: "Jewelry", slug: "jewelry", productCount: 3 }],
  },
];

type SampleProduct = V1ProductResponse &
  Required<
    Pick<
      V1ProductResponse,
      | "id"
      | "name"
      | "slug"
      | "category"
      | "subcategory"
      | "price"
      | "hasImage"
      | "rating"
      | "reviewCount"
      | "stock"
      | "soldCount"
    >
  >;

const sampleProducts: SampleProduct[] = [
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000001",
    name: "Handwoven Silk Krama",
    slug: "handwoven-silk-krama",
    category: "Weaving",
    subcategory: "Silk",
    price: usd("42.00"),
    hasImage: false,
    rating: 4.6,
    reviewCount: 12,
    stock: 8,
    soldCount: 31,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000002",
    name: "Lotus Silk Scarf",
    slug: "lotus-silk-scarf",
    category: "Weaving",
    subcategory: "Silk",
    price: usd("36.50"),
    hasImage: false,
    rating: 4.8,
    reviewCount: 9,
    stock: 14,
    soldCount: 24,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000003",
    name: "Raw Silk Table Runner",
    slug: "raw-silk-table-runner",
    category: "Weaving",
    subcategory: "Silk",
    price: usd("28.00"),
    hasImage: false,
    rating: 4.4,
    reviewCount: 5,
    stock: 0,
    soldCount: 17,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000004",
    name: "Checkered Cotton Krama",
    slug: "checkered-cotton-krama",
    category: "Weaving",
    subcategory: "Cotton",
    price: usd("16.00"),
    hasImage: false,
    rating: 4.7,
    reviewCount: 15,
    stock: 25,
    soldCount: 40,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000005",
    name: "Stoneware Teapot",
    slug: "stoneware-teapot",
    category: "Ceramics",
    subcategory: "Stoneware",
    price: usd("32.00"),
    hasImage: false,
    rating: 4.5,
    reviewCount: 6,
    stock: 6,
    soldCount: 12,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000006",
    name: "Glazed Ceramic Bowl Set",
    slug: "glazed-ceramic-bowl-set",
    category: "Ceramics",
    subcategory: "Glazed",
    price: usd("24.50"),
    hasImage: false,
    rating: 4.3,
    reviewCount: 7,
    stock: 10,
    soldCount: 19,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000007",
    name: "Carved Sandalwood Elephant",
    slug: "carved-sandalwood-elephant",
    category: "Woodcarving",
    subcategory: "Statues",
    price: usd("19.00"),
    hasImage: false,
    rating: 4.9,
    reviewCount: 4,
    stock: 5,
    soldCount: 9,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000008",
    name: "Teak Serving Tray",
    slug: "teak-serving-tray",
    category: "Woodcarving",
    subcategory: "Homeware",
    price: usd("27.00"),
    hasImage: false,
    rating: 4.2,
    reviewCount: 3,
    stock: 7,
    soldCount: 11,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000009",
    name: "Hand-Stitched Leather Satchel",
    slug: "hand-stitched-leather-satchel",
    category: "Leather",
    subcategory: "Bags",
    price: usd("58.00"),
    hasImage: false,
    rating: 4.6,
    reviewCount: 8,
    stock: 4,
    soldCount: 22,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000010",
    name: "Tooled Leather Wallet",
    slug: "tooled-leather-wallet",
    category: "Leather",
    subcategory: "Wallets",
    price: usd("18.00"),
    hasImage: false,
    rating: 4.4,
    reviewCount: 10,
    stock: 30,
    soldCount: 35,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000011",
    name: "Silver Lotus Pendant",
    slug: "silver-lotus-pendant",
    category: "Silver",
    subcategory: "Jewelry",
    price: usd("34.00"),
    hasImage: false,
    rating: 4.7,
    reviewCount: 6,
    stock: 9,
    soldCount: 16,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000012",
    name: "Silver Bell Earrings",
    slug: "silver-bell-earrings",
    category: "Silver",
    subcategory: "Jewelry",
    price: usd("21.00"),
    hasImage: false,
    rating: 4.5,
    reviewCount: 5,
    stock: 3,
    soldCount: 14,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000013",
    name: "Khmer Silk Sampot",
    slug: "khmer-silk-sampot",
    category: "Weaving",
    subcategory: "Silk",
    price: usd("65.00"),
    hasImage: false,
    rating: 4.9,
    reviewCount: 3,
    stock: 5,
    soldCount: 8,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000014",
    name: "Woven Cotton Tablecloth",
    slug: "woven-cotton-tablecloth",
    category: "Weaving",
    subcategory: "Cotton",
    price: usd("22.00"),
    hasImage: false,
    rating: 4.3,
    reviewCount: 4,
    stock: 12,
    soldCount: 13,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000015",
    name: "Khmer Ceramic Vase",
    slug: "khmer-ceramic-vase",
    category: "Ceramics",
    subcategory: "Glazed",
    price: usd("29.50"),
    hasImage: false,
    rating: 4.5,
    reviewCount: 5,
    stock: 8,
    soldCount: 10,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000016",
    name: "Apsara Relief Panel",
    slug: "apsara-relief-panel",
    category: "Woodcarving",
    subcategory: "Statues",
    price: usd("45.00"),
    hasImage: false,
    rating: 4.8,
    reviewCount: 2,
    stock: 3,
    soldCount: 5,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000017",
    name: "Leather Passport Holder",
    slug: "leather-passport-holder",
    category: "Leather",
    subcategory: "Wallets",
    price: usd("14.00"),
    hasImage: false,
    rating: 4.2,
    reviewCount: 9,
    stock: 20,
    soldCount: 27,
  },
  {
    id: "01937b3c-7d2e-7c3a-9a1f-000000000018",
    name: "Silver Khmer Bracelet",
    slug: "silver-khmer-bracelet",
    category: "Silver",
    subcategory: "Jewelry",
    price: usd("27.00"),
    hasImage: false,
    rating: 4.6,
    reviewCount: 7,
    stock: 6,
    soldCount: 19,
  },
];

function matches(value: string | undefined, needle: string): boolean {
  return (value ?? "").toLowerCase() === needle.trim().toLowerCase();
}

function priceOf(product: V1ProductResponse): number {
  return Number(product.price?.amount ?? "0");
}

export function mockCategories(): CategoryListResponse {
  return { categories: sampleCategories, total: sampleCategories.length };
}

interface MockStore {
  storeId: string;
  sellerId: string;
  sellerName: string;
  storeName: string;
  location: string;
}

const storeByCategory: Record<string, MockStore> = {
  Weaving: {
    storeId: "018f0000-0000-7000-8000-000000000001",
    sellerId: "018f0000-0000-7000-8000-000000000011",
    sellerName: "Angkor Silk",
    storeName: "Angkor Silk Studio",
    location: "Siem Reap",
  },
  Ceramics: {
    storeId: "018f0000-0000-7000-8000-000000000003",
    sellerId: "018f0000-0000-7000-8000-000000000013",
    sellerName: "Tonle Ceramics",
    storeName: "Tonle Ceramics",
    location: "Kampong Chhnang",
  },
  Woodcarving: {
    storeId: "018f0000-0000-7000-8000-000000000004",
    sellerId: "018f0000-0000-7000-8000-000000000014",
    sellerName: "Bayon Woodcraft",
    storeName: "Bayon Woodcraft",
    location: "Siem Reap",
  },
  Leather: {
    storeId: "018f0000-0000-7000-8000-000000000002",
    sellerId: "018f0000-0000-7000-8000-000000000012",
    sellerName: "Mekong Leather Goods",
    storeName: "Mekong Leather Goods",
    location: "Phnom Penh",
  },
  Silver: {
    storeId: "018f0000-0000-7000-8000-000000000005",
    sellerId: "018f0000-0000-7000-8000-000000000015",
    sellerName: "Angkor Silverworks",
    storeName: "Angkor Silverworks",
    location: "Siem Reap",
  },
};

function mockDescription(product: V1ProductResponse): string {
  const craft = product.subcategory?.toLowerCase() ?? "handcrafted";
  const category = product.category ?? "Cambodia";
  return [
    `${product.name} is a ${craft} piece from ${category}, made by a Cambodian store.`,
    "Each piece is made in small batches, so small differences in color and finish are part of the craft.",
  ].join("\n\n");
}

export function mockProductDetail(
  idOrSlug: string
): V1ProductDetailResponse | null {
  const product = sampleProducts.find(
    (item) => item.slug === idOrSlug || item.id === idOrSlug
  );
  if (!product) {
    return null;
  }

  const store = storeByCategory[product.category ?? ""] ?? {
    sellerId: product.id ?? "",
    sellerName: product.category ?? "Psara",
    storeName: product.category ?? "Psara",
    location: "Cambodia",
  };

  const related = [...sampleProducts]
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category)
    )
    .slice(0, limits.relatedProducts);

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: mockDescription(product),
    price: product.price,
    ...(product.slug === "handwoven-silk-krama"
      ? { compareAtPrice: usd("48.00") }
      : {}),
    category: product.category,
    subcategory: product.subcategory,
    sellerId: store.sellerId,
    sellerName: store.sellerName,
    storeName: store.storeName,
    location: store.location,
    images: [],
    variants: [],
    rating: product.rating,
    reviewCount: product.reviewCount,
    stock: product.stock,
    soldCount: product.soldCount,
    status: "ACTIVE",
    hasImage: false,
    related,
  };
}

export function mockListProducts(
  query: MockProductQuery = {}
): PageResponseV1ProductResponse {
  const search = (query.search ?? "").trim().toLowerCase();
  let items = [...sampleProducts];

  if (search.length > 0) {
    items = items.filter((product) =>
      [product.name, product.category, product.subcategory].some((value) =>
        (value ?? "").toLowerCase().includes(search)
      )
    );
  }

  const category = query.category;
  if (category) {
    items = items.filter((product) => matches(product.category, category));
  }

  const subcategory = query.subcategory;
  if (subcategory) {
    items = items.filter((product) =>
      matches(product.subcategory, subcategory)
    );
  }

  const storeId = query.storeId;
  if (storeId) {
    items = items.filter((product) => {
      const store = storeByCategory[product.category ?? ""];
      return store?.storeId === storeId || store?.sellerId === storeId;
    });
  }

  const priceMin = query.priceMin;
  if (typeof priceMin === "number") {
    items = items.filter((product) => priceOf(product) >= priceMin);
  }

  const priceMax = query.priceMax;
  if (typeof priceMax === "number") {
    items = items.filter((product) => priceOf(product) <= priceMax);
  }

  switch (query.sort) {
    case "price-low":
      items.sort((a, b) => priceOf(a) - priceOf(b));
      break;
    case "price-high":
      items.sort((a, b) => priceOf(b) - priceOf(a));
      break;
    case "rating":
      items.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      break;
    case "popular":
      items.sort((a, b) => (b.soldCount ?? 0) - (a.soldCount ?? 0));
      break;
    default:
      // "newest": sample order is treated as newest first.
      break;
  }

  const limit = Math.min(
    Math.max(query.limit ?? limits.productsPerPage, 1),
    limits.maxProductsPerPage
  );
  const page = Math.max(query.page ?? 1, 1);
  const start = (page - 1) * limit;
  const paged = items.slice(start, start + limit);

  return {
    items: paged,
    page,
    limit,
    total: items.length,
    hasNext: start + limit < items.length,
  };
}
