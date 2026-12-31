import { useEffect, useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ALL_CATEGORIES, ALL_SIZES, PRODUCTS, UNIQUE_COLORS } from '../data/products';
import type { DressCategory, DressSize } from '../types';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-4000', label: 'Under ₹4,000', min: 0, max: 3999 },
  { id: '4000-7000', label: '₹4,000 – ₹7,000', min: 4000, max: 7000 },
  { id: '7000-15000', label: '₹7,000 – ₹15,000', min: 7001, max: 15000 },
  { id: 'above-15000', label: 'Above ₹15,000', min: 15001, max: Infinity },
] as const;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useStore();

  const initialCategory = (searchParams.get('category') as DressCategory | null) || 'All';
  const initialQuery = searchParams.get('q') || '';
  const initialFilter = searchParams.get('filter') || '';
  const initialWishlistOnly = searchParams.get('wishlist') === 'true';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<DressCategory | 'All'>(
    ALL_CATEGORIES.includes(initialCategory as DressCategory) ? (initialCategory as DressCategory) : 'All',
  );
  const [selectedSize, setSelectedSize] = useState<DressSize | 'All'>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedPriceId, setSelectedPriceId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>(initialFilter === 'new' ? 'newest' : 'featured');
  const [wishlistOnly, setWishlistOnly] = useState<boolean>(initialWishlistOnly);
  const [bestsellerOnly, setBestsellerOnly] = useState<boolean>(initialFilter === 'bestsellers');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params if user clicks nav links while already on /shop
  const urlCategory = searchParams.get('category');
  const urlQuery = searchParams.get('q');
  const urlFilter = searchParams.get('filter');
  const urlWishlist = searchParams.get('wishlist');

  useEffect(() => {
    if (urlCategory && ALL_CATEGORIES.includes(urlCategory as DressCategory)) {
      setSelectedCategory(urlCategory as DressCategory);
    } else if (urlCategory === null) {
      setSelectedCategory('All');
    }

    if (urlQuery !== null) {
      setQuery(urlQuery);
    }

    if (urlFilter === 'bestsellers') {
      setBestsellerOnly(true);
      setSortBy('featured');
    } else if (urlFilter === 'new') {
      setSortBy('newest');
      setBestsellerOnly(false);
    } else {
      setBestsellerOnly(false);
    }

    setWishlistOnly(urlWishlist === 'true');
  }, [urlCategory, urlQuery, urlFilter, urlWishlist]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const priceBand = PRICE_RANGES.find((r) => r.id === selectedPriceId) || PRICE_RANGES[0];

    const matches = PRODUCTS.filter((product) => {
      if (wishlistOnly && !wishlist.includes(product.id)) return false;
      if (bestsellerOnly && !product.isBestseller) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) return false;
      if (selectedColor !== 'All' && product.color !== selectedColor) return false;
      if (product.price < priceBand.min || product.price > priceBand.max) return false;
      if (q) {
        const haystack = `${product.name} ${product.category} ${product.color} ${product.fabric} ${product.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
        break;
    }

    return sorted;
  }, [
    query,
    selectedCategory,
    selectedSize,
    selectedColor,
    selectedPriceId,
    sortBy,
    wishlistOnly,
    bestsellerOnly,
    wishlist,
  ]);

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedSize !== 'All' ||
    selectedColor !== 'All' ||
    selectedPriceId !== 'all' ||
    wishlistOnly ||
    bestsellerOnly;

  const resetAllFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedSize('All');
    setSelectedColor('All');
    setSelectedPriceId('all');
    setSortBy('featured');
    setWishlistOnly(false);
    setBestsellerOnly(false);
    setSearchParams({});
  };

  const renderFilterControls = () => (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#222222]/60 mb-3">
          Category
        </h3>
        <div className="flex flex-col space-y-1">
          {(['All', ...ALL_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-left py-1.5 text-sm transition-colors flex items-center justify-between cursor-pointer ${
                  active
                    ? 'text-[#5B2A45] font-medium'
                    : 'text-[#222222]/75 hover:text-[#5B2A45]'
                }`}
              >
                <span>{cat === 'All' ? 'All Categories' : cat}</span>
                {active && <span className="w-1.5 h-1.5 bg-[#B8975A]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      <div className="pt-6 border-t border-[#222222]/10">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#222222]/60 mb-3">
          Size
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setSelectedSize('All')}
            className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
              selectedSize === 'All'
                ? 'bg-[#5B2A45] text-[#FAF7F2] border-[#5B2A45]'
                : 'border-[#222222]/20 text-[#222222]/80 hover:border-[#5B2A45]'
            }`}
          >
            All
          </button>
          {ALL_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(selectedSize === sz ? 'All' : sz)}
              className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                selectedSize === sz
                  ? 'bg-[#5B2A45] text-[#FAF7F2] border-[#5B2A45]'
                  : 'border-[#222222]/20 text-[#222222]/80 hover:border-[#5B2A45]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div className="pt-6 border-t border-[#222222]/10">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#222222]/60 mb-3">
          Colour
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedColor('All')}
            className={`w-full text-left py-1 text-sm cursor-pointer ${
              selectedColor === 'All'
                ? 'text-[#5B2A45] font-medium'
                : 'text-[#222222]/75 hover:text-[#5B2A45]'
            }`}
          >
            All Colours
          </button>
          {UNIQUE_COLORS.map((c) => {
            const active = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColor(active ? 'All' : c.name)}
                className={`w-full flex items-center gap-2.5 py-1 text-sm text-left cursor-pointer ${
                  active ? 'text-[#5B2A45] font-medium' : 'text-[#222222]/75 hover:text-[#5B2A45]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 border shrink-0 ${
                    active ? 'border-[#5B2A45] scale-110' : 'border-[#222222]/25'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="pt-6 border-t border-[#222222]/10">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#222222]/60 mb-3">
          Price Range
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((band) => {
            const active = selectedPriceId === band.id;
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => setSelectedPriceId(band.id)}
                className={`w-full text-left py-1 text-sm cursor-pointer tabular-nums ${
                  active ? 'text-[#5B2A45] font-medium' : 'text-[#222222]/75 hover:text-[#5B2A45]'
                }`}
              >
                {band.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Saved / Collection shortcuts */}
      <div className="pt-6 border-t border-[#222222]/10 space-y-2">
        <button
          type="button"
          onClick={() => setWishlistOnly((v) => !v)}
          className={`w-full flex items-center justify-between py-2 px-3 border text-xs font-medium transition-colors cursor-pointer ${
            wishlistOnly
              ? 'border-[#5B2A45] bg-[#5B2A45] text-[#FAF7F2]'
              : 'border-[#222222]/20 text-[#222222]/80 hover:border-[#5B2A45]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Saved Wishlist</span>
          </span>
          <span className="tabular-nums">{wishlist.length}</span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="w-full py-2 text-xs text-[#5B2A45] underline underline-offset-4 hover:text-[#451F34] cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="pb-8 border-b border-[#222222]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Alora Boutique
        </p>
        <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222]">
            {wishlistOnly
              ? 'Saved Wishlist'
              : selectedCategory === 'All'
                ? 'All Dresses'
                : `${selectedCategory} Collection`}
          </h1>
          <p className="text-sm text-[#222222]/65 tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} styles
          </p>
        </div>

        {/* Search + Sort Toolbar */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#222222]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by silhouette, fabric, or colour..."
              aria-label="Filter dresses by search term"
              className="w-full pl-10 pr-4 py-2.5 bg-white/70 border border-[#222222]/20 text-sm text-[#222222] placeholder:text-[#222222]/45 focus:border-[#5B2A45] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 sm:ml-auto">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-[#222222]/20 text-sm text-[#222222] hover:border-[#5B2A45] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <label className="flex items-center gap-2 text-sm text-[#222222]/70">
              <span className="hidden sm:inline whitespace-nowrap">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort dresses"
                className="bg-white/70 border border-[#222222]/20 px-3 py-2.5 text-sm text-[#222222] focus:border-[#5B2A45] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3" aria-label="Product filters">
          {renderFilterControls()}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-[#222222]/10 bg-[#F2ECE1]/40 px-6">
              <h2 className="font-serif text-2xl text-[#222222]">No matching dresses found</h2>
              <p className="text-sm text-[#222222]/65 mt-2 max-w-md mx-auto">
                {wishlistOnly
                  ? 'Tap the heart icon on any dress to save it here for later.'
                  : 'Try loosening your category, size, colour, or price filter to view more styles.'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-6 px-6 py-2.5 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium hover:bg-[#451F34] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filter dresses">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-[#222222]/40 cursor-pointer"
          />
          <aside className="relative z-10 w-80 max-w-[88vw] bg-[#FAF7F2] h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#222222]/10">
              <h2 className="font-serif text-xl text-[#222222]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters panel"
                className="p-1 text-[#222222]/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterControls()}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full py-3 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium cursor-pointer"
            >
              Show {filteredProducts.length} Dresses
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
