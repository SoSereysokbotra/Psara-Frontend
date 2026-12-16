"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import {
  Button,
  Card,
  Input,
  Select,
  type SelectOption,
} from "@/components/ui";
import type { Category } from "@/features/products/api";
import {
  hasActiveProductQuery,
  isProductSort,
  productQueryString,
  type ProductListFilters,
  type ProductSort,
} from "@/features/products/query";

export interface ProductFiltersProps {
  locale: Locale;
  categories: readonly Category[];
  filters: ProductListFilters;
}

/**
 * Search, filter and sort bar for the product listing. Values are applied by
 * navigating to /products with query params so the page stays server-rendered
 * and shareable (F-26).
 */
export function ProductFilters({
  locale,
  categories,
  filters,
}: ProductFiltersProps) {
  const router = useRouter();
  const labels = getMessages(locale).products;
  const [pending, startTransition] = useTransition();

  const [search, setSearch] = useState(filters.search);
  const [category, setCategory] = useState(filters.category);
  const [subcategory, setSubcategory] = useState(filters.subcategory);
  const [sort, setSort] = useState<ProductSort>(filters.sort);
  const [priceMin, setPriceMin] = useState(
    filters.priceMin !== undefined ? String(filters.priceMin) : ""
  );
  const [priceMax, setPriceMax] = useState(
    filters.priceMax !== undefined ? String(filters.priceMax) : ""
  );
  const [priceError, setPriceError] = useState<string | null>(null);

  const selectedCategory = categories.find((item) => item.slug === category);
  const subcategories = selectedCategory?.subcategories ?? [];

  const categoryOptions: SelectOption[] = [
    { value: "", label: labels.allCategories },
    ...categories.flatMap((item) =>
      item.slug ? [{ value: item.slug, label: item.name ?? item.slug }] : []
    ),
  ];
  if (
    category &&
    !categoryOptions.some((option) => option.value === category)
  ) {
    categoryOptions.push({ value: category, label: category });
  }

  const subcategoryOptions: SelectOption[] = [
    { value: "", label: labels.allSubcategories },
    ...subcategories.flatMap((item) =>
      item.slug ? [{ value: item.slug, label: item.name ?? item.slug }] : []
    ),
  ];
  if (
    subcategory &&
    !subcategoryOptions.some((option) => option.value === subcategory)
  ) {
    subcategoryOptions.push({ value: subcategory, label: subcategory });
  }

  const sortOptions: SelectOption[] = [
    { value: "newest", label: labels.sortNewest },
    { value: "price-low", label: labels.sortPriceLow },
    { value: "price-high", label: labels.sortPriceHigh },
    { value: "rating", label: labels.sortRating },
    { value: "popular", label: labels.sortPopular },
  ];

  const hasActive = hasActiveProductQuery(filters);
  const priceMaxErrorProps = priceError ? { error: priceError } : {};

  function handleCategoryChange(value: string) {
    setCategory(value);
    const nextCategory = categories.find((item) => item.slug === value);
    const stillValid =
      nextCategory?.subcategories?.some((item) => item.slug === subcategory) ??
      false;
    if (!stillValid) {
      setSubcategory("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const min = priceMin.trim() === "" ? undefined : Number(priceMin);
    const max = priceMax.trim() === "" ? undefined : Number(priceMax);

    if (
      min !== undefined &&
      max !== undefined &&
      Number.isFinite(min) &&
      Number.isFinite(max) &&
      max < min
    ) {
      setPriceError(labels.priceRangeError);
      return;
    }

    setPriceError(null);
    const queryString = productQueryString({
      search: search.trim(),
      category,
      subcategory,
      storeId: filters.storeId,
      location: filters.location,
      collection: filters.collection,
      priceMin: min !== undefined && Number.isFinite(min) ? min : undefined,
      priceMax: max !== undefined && Number.isFinite(max) ? max : undefined,
      sort,
    });
    startTransition(() => {
      router.push(
        queryString ? `${routes.products}?${queryString}` : routes.products
      );
    });
  }

  function handleClear() {
    setPriceError(null);
    startTransition(() => {
      router.push(routes.products);
    });
  }

  return (
    <Card>
      <form
        aria-label={labels.filtersLabel}
        onSubmit={handleSubmit}
        className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4"
      >
        <div className="sm:col-span-2">
          <Input
            label={labels.searchLabel}
            type="search"
            name="search"
            placeholder={labels.searchPlaceholder}
            maxLength={100}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <Select
          label={labels.categoryLabel}
          options={categoryOptions}
          value={category}
          onChange={(event) => handleCategoryChange(event.target.value)}
        />

        <Select
          label={labels.subcategoryLabel}
          options={subcategoryOptions}
          value={subcategory}
          disabled={!category || subcategoryOptions.length <= 1}
          onChange={(event) => setSubcategory(event.target.value)}
        />

        <Select
          label={labels.sortLabel}
          options={sortOptions}
          value={sort}
          onChange={(event) => {
            if (isProductSort(event.target.value)) {
              setSort(event.target.value);
            }
          }}
        />

        <Input
          label={labels.priceMinLabel}
          type="number"
          name="priceMin"
          min={0}
          step="0.01"
          inputMode="decimal"
          value={priceMin}
          onChange={(event) => {
            setPriceMin(event.target.value);
            if (priceError) {
              setPriceError(null);
            }
          }}
        />

        <Input
          label={labels.priceMaxLabel}
          type="number"
          name="priceMax"
          min={0}
          step="0.01"
          inputMode="decimal"
          value={priceMax}
          {...priceMaxErrorProps}
          onChange={(event) => {
            setPriceMax(event.target.value);
            if (priceError) {
              setPriceError(null);
            }
          }}
        />

        <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-1">
          <Button
            type="submit"
            loading={pending}
            className="flex-1 lg:flex-none"
          >
            {labels.apply}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
            disabled={!hasActive || pending}
          >
            {labels.clear}
          </Button>
        </div>
      </form>
    </Card>
  );
}
