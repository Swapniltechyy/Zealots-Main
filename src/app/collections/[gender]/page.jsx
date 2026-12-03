'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '../../../context/StoreContext';
import { MEN_CATEGORIES, WOMEN_CATEGORIES } from '../../../data/categories';
import ProductCard from '../../../components/ProductCard';
import { SlidersHorizontal, ChevronDown, X, Check, Filter } from 'lucide-react';
import { formatPrice } from '../../../lib/utils';

function CollectionContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const gender = params.gender === 'women' ? 'women' : 'men';
  
  const { products } = useStore();

  const categories = gender === 'women' ? WOMEN_CATEGORIES : MEN_CATEGORIES;
  const initialCategory = searchParams.get('category') || 'all';
  const initialFilter = searchParams.get('filter') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceMax, setPriceMax] = useState(8000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category param if URL changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'];
  const colorsList = [
    { label: 'Black', hex: '#1c1c1c' },
    { label: 'Navy', hex: '#152238' },
    { label: 'Grey', hex: '#9E9E9E' },
    { label: 'Cream / Beige', hex: '#E8E2D2' },
    { label: 'Pine Green', hex: '#1E3F20' },
    { label: 'Taupe / Earth', hex: '#9B8B79' }
  ];

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceMax(8000);
    setInStockOnly(false);
    setSortBy('featured');
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Gender match
        if (p.gender !== gender && p.gender !== 'unisex') return false;

        // Category match
        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
          return false;
        }

        // New Drop or Best Seller URL filter
        if (initialFilter === 'new' && !p.isNew) return false;
        if (initialFilter === 'bestseller' && !p.isBestSeller) return false;

        // In stock
        if (inStockOnly && !p.inStock) return false;

        // Price
        if (p.price > priceMax) return false;

        // Sizes
        if (selectedSizes.length > 0) {
          const hasSize = p.sizes?.some((s) => selectedSizes.includes(s));
          if (!hasSize) return false;
        }

        // Colors
        if (selectedColors.length > 0) {
          const matchesColor = selectedColors.some((color) => {
            if (color === 'Black' && (p.colorName?.toLowerCase().includes('black') || p.colorName?.toLowerCase().includes('carbon') || p.colorName?.toLowerCase().includes('onyx') || p.colorName?.toLowerCase().includes('charcoal'))) return true;
            if (color === 'Navy' && (p.colorName?.toLowerCase().includes('navy') || p.colorName?.toLowerCase().includes('blue'))) return true;
            if (color === 'Grey' && (p.colorName?.toLowerCase().includes('grey') || p.colorName?.toLowerCase().includes('concrete'))) return true;
            if (color === 'Cream / Beige' && (p.colorName?.toLowerCase().includes('cream') || p.colorName?.toLowerCase().includes('sand') || p.colorName?.toLowerCase().includes('bone') || p.colorName?.toLowerCase().includes('white') || p.colorName?.toLowerCase().includes('oat'))) return true;
            if (color === 'Pine Green' && (p.colorName?.toLowerCase().includes('green') || p.colorName?.toLowerCase().includes('pine') || p.colorName?.toLowerCase().includes('olive'))) return true;
            if (color === 'Taupe / Earth' && (p.colorName?.toLowerCase().includes('taupe') || p.colorName?.toLowerCase().includes('coffee') || p.colorName?.toLowerCase().includes('khaki'))) return true;
            return false;
          });
          if (!matchesColor) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        if (sortBy === 'new') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // featured
      });
  }, [products, gender, selectedCategory, initialFilter, inStockOnly, priceMax, selectedSizes, selectedColors, sortBy]);

  const activeFiltersCount = 
    (selectedCategory !== 'all' ? 1 : 0) +
    selectedSizes.length +
    selectedColors.length +
    (priceMax < 8000 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      
      {/* Collection Header Banner */}
      <div className="bg-[#fbfbfb] border-b border-neutral-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-400">
            ZEALOTS® Flagship Store
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-black mt-2">
            {gender === 'women' ? "Women's Collection" : "Men's Collection"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl mx-auto">
            {gender === 'women'
              ? 'Sculptural cocoon hoodies, wide barrel pants, cropped silhouettes, and luxury heavyweight staples.'
              : 'Architectural streetwear featuring 450 GSM custom French Terry, barrel denim, and minimal utilitarian jackets.'}
          </p>

          {/* Subcategory Pills Carousel */}
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all rounded-none ${
                    active
                      ? 'bg-black text-white'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:border-black hover:text-black'
                  }`}
                >
                  {cat.name}
                  {cat.gsm && (
                    <span className="ml-1.5 text-[9px] opacity-75 font-mono">({cat.gsm})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Section with Sidebar & Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Controls Bar */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-4 pb-6 border-b border-neutral-200">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 border border-black text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider text-black whitespace-nowrap flex-shrink-0"
            >
              <Filter className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" /> Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-tight sm:tracking-wider whitespace-nowrap truncate">
              Showing <strong>{filteredProducts.length}</strong> Products
            </span>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <label htmlFor="sort-select" className="text-xs text-neutral-500 font-medium uppercase tracking-wider hidden sm:inline">
              Sort By:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider bg-white border border-neutral-300 py-1.5 sm:py-2 px-1.5 sm:px-3 focus:outline-none focus:border-black cursor-pointer max-w-[125px] sm:max-w-none"
            >
              <option value="featured">Featured Drops</option>
              <option value="bestseller">Best Sellers</option>
              <option value="new">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex gap-8 pt-8 items-start">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0 space-y-6 pr-4 border-r border-neutral-100">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
              <span className="text-xs font-extrabold uppercase tracking-widest text-black">
                Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </span>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-[11px] font-semibold text-neutral-500 hover:text-black uppercase tracking-wider underline"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Sizes */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-3">
                Size
              </h4>
              <div className="grid grid-cols-4 gap-1.5">
                {sizesList.map((size) => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`h-8 text-xs font-bold flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-neutral-800 border-neutral-200 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colors */}
            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-3">
                Color Palette
              </h4>
              <div className="space-y-2">
                {colorsList.map((color) => {
                  const isSelected = selectedColors.includes(color.label);
                  return (
                    <button
                      key={color.label}
                      onClick={() => toggleColor(color.label)}
                      className="flex items-center justify-between w-full text-xs text-neutral-700 hover:text-black group text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-neutral-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className={isSelected ? 'font-bold text-black' : ''}>{color.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-black" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="pt-2">
              <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
                <span>Max Price</span>
                <span className="font-mono text-neutral-900">{formatPrice(priceMax)}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="8000"
                step="500"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 mt-1">
                <span>₹1,000</span>
                <span>₹8,000</span>
              </div>
            </div>

            {/* Availability */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-neutral-800">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded-none accent-black w-4 h-4"
                />
                In Stock Items Only
              </label>
            </div>

          </div>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-neutral-300 p-8">
                <h3 className="text-base font-bold uppercase tracking-wider text-black">
                  No products found
                </h3>
                <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                  Try relaxing your size, color, or price filters to see more available drops.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-5 px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Filters Slide-over */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-white shadow-2xl flex flex-col p-5 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <h3 className="text-sm font-bold uppercase tracking-wider text-black">
                  Filter Products
                </h3>
                <button onClick={() => setMobileFilterOpen(false)} className="p-1">
                  <X className="w-5 h-5 text-neutral-500" />
                </button>
              </div>

              {/* Mobile Filter Controls */}
              <div className="py-6 space-y-6 flex-1">
                {/* Categories */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Category</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCategory(c.slug)}
                        className={`text-xs px-2.5 py-1.5 border ${
                          selectedCategory === c.slug
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-neutral-700 border-neutral-200'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Size</h4>
                  <div className="grid grid-cols-4 gap-1.5">
                    {sizesList.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`h-8 text-xs font-bold border ${
                          selectedSizes.includes(size)
                            ? 'bg-black text-white border-black'
                            : 'bg-white border-neutral-200 text-neutral-800'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Max Price</span>
                    <span>{formatPrice(priceMax)}</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="8000"
                    step="500"
                    value={priceMax}
                    onChange={(e) => setPriceMax(Number(e.target.value))}
                    className="w-full accent-black"
                  />
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-neutral-200 flex gap-2">
                <button
                  onClick={clearAllFilters}
                  className="w-1/2 py-3 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-black"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-1/2 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-xs uppercase font-bold tracking-widest text-neutral-400">Loading Collection...</div>}>
      <CollectionContent />
    </Suspense>
  );
}
