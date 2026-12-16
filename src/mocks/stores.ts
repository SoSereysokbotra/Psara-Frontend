/**
 * Contract-matched sample data for store-service (rules F-21, Q-6).
 * Used only during local design review while the gateway (ISS-019) does not
 * route store requests. Shapes match contracts/openapi/store-service.yaml.
 */
import { limits } from "@/config/limits";
import type { components } from "@/lib/api/generated/store-service";

type SellerListResponse = components["schemas"]["SellerListResponse"];
type SellerResponse = components["schemas"]["SellerResponse"];
type PublicStoreResponse = components["schemas"]["PublicStoreResponse"];
type PageResponsePublicStoreResponse =
  components["schemas"]["PageResponsePublicStoreResponse"];
type PublicStoreCategories = components["schemas"]["PublicStoreCategories"];
type V1StoreCollections = components["schemas"]["V1StoreCollections"];
type OwnerStoreResponse = components["schemas"]["OwnerStoreResponse"];
type OwnerStoreCategories = components["schemas"]["OwnerStoreCategories"];

const sampleSellers: SellerResponse[] = [
  {
    id: "018f0000-0000-7000-8000-000000000011",
    slug: "angkor-silk-studio",
    name: "Angkor Silk",
    storeName: "Angkor Silk Studio",
    location: "Siem Reap",
    productCount: 4,
    rating: 4.6,
    reviewCount: 41,
    soldCount: 112,
    hasAccount: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000012",
    slug: "mekong-leather-goods",
    name: "Mekong Leather Goods",
    storeName: "Mekong Leather Goods",
    location: "Phnom Penh",
    productCount: 2,
    rating: 4.5,
    reviewCount: 18,
    soldCount: 57,
    hasAccount: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000013",
    slug: "tonle-ceramics",
    name: "Tonle Ceramics",
    storeName: "Tonle Ceramics",
    location: "Kampong Chhnang",
    productCount: 2,
    rating: 4.4,
    reviewCount: 13,
    soldCount: 31,
    hasAccount: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000014",
    slug: "bayon-woodcraft",
    name: "Bayon Woodcraft",
    storeName: "Bayon Woodcraft",
    location: "Siem Reap",
    productCount: 2,
    rating: 4.6,
    reviewCount: 7,
    soldCount: 20,
    hasAccount: true,
  },
];

const sampleStores: PublicStoreResponse[] = [
  {
    id: "018f0000-0000-7000-8000-000000000001",
    slug: "angkor-silk-studio",
    name: "Angkor Silk Studio",
    location: "Siem Reap",
    categoryName: "Weaving",
    tagline: "Handwoven silk from Siem Reap.",
    description:
      "Angkor Silk Studio weaves traditional Khmer krama, scarves and table textiles using natural dyes in Siem Reap.",
    announcement: "New seasonal silk weave batch now available.",
    phoneNumber: "+855 12 000 111",
    showContact: true,
    rating: 4.6,
    reviewCount: 41,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000002",
    slug: "mekong-leather-goods",
    name: "Mekong Leather Goods",
    location: "Phnom Penh",
    categoryName: "Leather",
    tagline: "Hand-stitched leather bags and wallets.",
    rating: 4.5,
    reviewCount: 18,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000003",
    slug: "tonle-ceramics",
    name: "Tonle Ceramics",
    location: "Kampong Chhnang",
    categoryName: "Ceramics",
    tagline: "Stoneware and glazed pottery.",
    rating: 4.4,
    reviewCount: 13,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000004",
    slug: "bayon-woodcraft",
    name: "Bayon Woodcraft",
    location: "Siem Reap",
    categoryName: "Woodcarving",
    tagline: "Carved wood pieces with Khmer motifs.",
    rating: 4.6,
    reviewCount: 7,
    isVerified: false,
  },
  {
    id: "018f0000-0000-7000-8000-000000000005",
    slug: "angkor-silverworks",
    name: "Angkor Silverworks",
    location: "Siem Reap",
    categoryName: "Silver",
    tagline: "Handmade silver jewelry and ornaments.",
    rating: 4.7,
    reviewCount: 6,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000006",
    slug: "koh-dach-weaving-house",
    name: "Koh Dach Weaving House",
    location: "Phnom Penh",
    categoryName: "Weaving",
    description: "Cotton and silk weaving from Koh Dach island.",
    rating: 4.3,
    reviewCount: 9,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000007",
    slug: "battambang-clay-studio",
    name: "Battambang Clay Studio",
    location: "Battambang",
    categoryName: "Ceramics",
    tagline: "Wheel-thrown clay pieces made in Battambang.",
    rating: 4.2,
    reviewCount: 4,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000008",
    slug: "kratie-leather-works",
    name: "Kratie Leather Works",
    location: "Kratie",
    categoryName: "Leather",
    tagline: "Small-batch leather goods.",
    rating: 4.8,
    reviewCount: 2,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000009",
    slug: "takeo-silver-house",
    name: "Takeo Silver House",
    location: "Takeo",
    categoryName: "Silver",
    tagline: "Traditional silver craft from Takeo.",
    rating: 4.5,
    reviewCount: 11,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000010",
    slug: "mondulkiri-weaving-collective",
    name: "Mondulkiri Weaving Collective",
    location: "Mondulkiri",
    categoryName: "Weaving",
    tagline: "Community weaving from Mondulkiri.",
    isVerified: false,
  },
  {
    id: "018f0000-0000-7000-8000-000000000015",
    slug: "siem-reap-leather-studio",
    name: "Siem Reap Leather Studio",
    location: "Siem Reap",
    categoryName: "Leather",
    tagline: "Bags, belts and accessories.",
    rating: 4.1,
    reviewCount: 6,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000016",
    slug: "oudong-woodcarving",
    name: "Oudong Woodcarving",
    location: "Kandal",
    categoryName: "Woodcarving",
    tagline: "Hand-carved homeware and statues.",
    rating: 4.4,
    reviewCount: 5,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000017",
    slug: "kampong-chhnang-heritage-ceramics-cooperative",
    name: "Kampong Chhnang Heritage Ceramics Cooperative",
    location: "Kampong Chhnang",
    categoryName: "Ceramics",
    tagline:
      "A shared studio of ceramic artists keeping traditional Kampong Chhnang shaping, glazing and firing methods alive for new homes.",
    rating: 4.3,
    reviewCount: 8,
    isVerified: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000018",
    slug: "ratanakiri-silver-crafts",
    name: "Ratanakiri Silver Crafts",
    location: "Ratanakiri",
    categoryName: "Silver",
    tagline: "Silver jewelry inspired by upland Khmer patterns.",
    rating: 4.6,
    reviewCount: 3,
    isVerified: false,
  },
];

export function mockSellerList(): SellerListResponse {
  return { sellers: sampleSellers, total: sampleSellers.length };
}

interface MockStoreListQuery {
  page?: number | undefined;
  limit?: number | undefined;
}

export function mockStoreList(
  query: MockStoreListQuery = {}
): PageResponsePublicStoreResponse {
  const limit = Math.min(
    Math.max(query.limit ?? limits.storesPerPage, 1),
    limits.maxStoresPerPage
  );
  const page = Math.max(query.page ?? 1, 1);
  const start = (page - 1) * limit;
  const items = sampleStores.slice(start, start + limit);

  return {
    items,
    page,
    limit,
    total: sampleStores.length,
    hasNext: start + limit < sampleStores.length,
  };
}

export function mockStoreDetail(idOrSlug: string): PublicStoreResponse | null {
  return (
    sampleStores.find(
      (store) => store.slug === idOrSlug || store.id === idOrSlug
    ) ?? null
  );
}

export function mockStoreCategories(idOrSlug: string): PublicStoreCategories {
  const store = mockStoreDetail(idOrSlug);
  if (!store || store.slug !== "angkor-silk-studio") {
    return { categories: [] };
  }
  return {
    categories: [
      {
        id: "018f0000-0000-7000-8000-000000000101",
        name: "Silk Scarves",
        slug: "silk-scarves",
        subcategories: [
          {
            id: "018f0000-0000-7000-8000-000000000102",
            name: "Krama",
            slug: "krama",
            visible: true,
            sortOrder: 1,
          },
          {
            id: "018f0000-0000-7000-8000-000000000103",
            name: "Shawls",
            slug: "shawls",
            visible: true,
            sortOrder: 2,
          },
        ],
      },
      {
        id: "018f0000-0000-7000-8000-000000000104",
        name: "Home Textiles",
        slug: "home-textiles",
        subcategories: [],
      },
    ],
  };
}

export function mockStoreCollections(idOrSlug: string): V1StoreCollections {
  const store = mockStoreDetail(idOrSlug);
  if (!store || store.slug !== "angkor-silk-studio") {
    return { collections: [] };
  }
  return {
    collections: [
      {
        id: "018f0000-0000-7000-8000-000000000201",
        ...(store.id ? { storeId: store.id } : {}),
        name: "Natural Dye Edition",
        slug: "natural-dye-edition",
        description: "Woven with indigo, lac and tree-bark dyes.",
        productCount: 4,
        sortOrder: 1,
      },
    ],
  };
}

export function mockMyStores(): OwnerStoreResponse[] {
  const first = sampleStores[0];
  if (!first) return [];
  return [
    {
      ...(first.id ? { id: first.id } : {}),
      ...(first.slug ? { slug: first.slug } : {}),
      ...(first.name ? { storeName: first.name } : {}),
      ...(first.tagline ? { storeTagline: first.tagline } : {}),
      ...(first.description ? { storeDescription: first.description } : {}),
      ...(first.location ? { location: first.location } : {}),
      ...(first.phoneNumber ? { phoneNumber: first.phoneNumber } : {}),
      ...(first.showContact !== undefined
        ? { showContact: first.showContact }
        : {}),
    },
  ];
}

export function mockMyStoreCategories(storeId: string): OwnerStoreCategories {
  if (storeId !== sampleStores[0]?.id) {
    return { categories: [] };
  }
  return {
    categories: [
      {
        id: "018f0000-0000-7000-8000-000000000101",
        storeId,
        name: "Silk Scarves",
        slug: "silk-scarves",
        visible: true,
        sortOrder: 1,
      },
      {
        id: "018f0000-0000-7000-8000-000000000104",
        storeId,
        name: "Home Textiles",
        slug: "home-textiles",
        visible: false,
        sortOrder: 2,
      },
    ],
  };
}
