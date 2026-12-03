'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { FilterModal, ExtendedFilters } from '@/components/modals/FilterModal';
import type { Category } from '@/lib/api/home';

interface ProductFiltersProps {
  onApply?: (filters: ExtendedFilters) => void;
  categories?: Category[];
  value?: ExtendedFilters;
  productCount?: number;
}

export function ProductFilters({ onApply, categories, value }: ProductFiltersProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [internalFilters, setInternalFilters] = useState<ExtendedFilters>({
    priceRange: 'all',
    sizes: [],
    sort: 'featured',
    maxPrice: null,
  });

  const activeFilters = value ?? internalFilters;
  const sort = activeFilters.sort || 'featured';
  const activeFilterCount =
    (activeFilters.categoryId ? 1 : 0) +
    (activeFilters.subcategoryId ? 1 : 0) +
    (activeFilters.maxPrice ? 1 : 0) +
    (activeFilters.priceRange && activeFilters.priceRange !== 'all' ? 1 : 0);

  const handleApplyFilters = (filters: ExtendedFilters) => {
    const nextFilters = { ...filters, sort: filters.sort || sort };
    if (!value) setInternalFilters(nextFilters);
    onApply?.(nextFilters);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSort = e.target.value;
    const nextFilters = { ...activeFilters, sort: newSort };
    if (!value) setInternalFilters(nextFilters);
    onApply?.(nextFilters);
  };

  return (
    <>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#B99A64]/60 bg-white px-5 py-2.5 text-[#271D1E] hover:border-[#863D46] hover:bg-[#E8D7CC]/45 transition-colors text-xs font-sans font-semibold tracking-wide"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#863D46]" />
          <span>Filter</span>
          {activeFilterCount > 0 ? (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#863D46] px-1.5 text-[10px] font-semibold text-[#F9F7F0]">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        <div className="rounded-full border border-[#B99A64]/60 bg-white px-5 py-2.5 hover:border-[#863D46] transition-colors">
          <select
            value={sort}
            onChange={handleSortChange}
            aria-label="Sort products"
            className="bg-transparent appearance-none outline-none text-xs font-sans font-semibold tracking-wide cursor-pointer pr-4 text-[#271D1E]"
          >
            <option value="featured">Featured</option>
            <option value="new">New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        categories={categories}
        initialFilters={activeFilters}
      />
    </>
  );
}
