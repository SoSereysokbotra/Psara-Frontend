export const limits = {
  productsPerPage: 12,
  maxProductsPerPage: 60,
  adminUsersPerPage: 20,
  maxAdminUsersPerPage: 100,
  maxAddresses: 20,
  maxWishlistMerge: 200,
  maxUploadBytes: 5 * 1024 * 1024,
  maxReviewImages: 6,
  ssrCacheSeconds: 60,
} as const;
