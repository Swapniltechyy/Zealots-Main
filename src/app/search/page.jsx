'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard';
import { Search } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const { products } = useStore();

  const filtered = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.colorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.fabric?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.gsm?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : products;

  return (
    <>
      <div className="border-b border-neutral-200 pb-6 mb-8 text-center max-w-xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Store Search</span>
        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-black mt-1">
          Search Catalogue
        </h1>

        <div className="mt-4 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search heavyweight hoodies, oversized tees, barrel pants..."
            className="w-full pl-10 pr-3 py-3 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
          />
        </div>
      </div>

      <div className="mb-6 flex justify-between items-center text-xs font-semibold text-neutral-500 uppercase tracking-wider">
        <span>{filtered.length} Results Found</span>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-neutral-300">
          <p className="text-sm font-bold uppercase tracking-wider text-black">No matching products</p>
          <p className="text-xs text-neutral-500 mt-1">Try searching for &quot;450 GSM&quot;, &quot;Denim&quot;, or &quot;Linen&quot;.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="w-full bg-white min-h-[75vh] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="text-center py-20 text-xs uppercase font-bold text-neutral-400">Loading Search...</div>}>
          <SearchContent />
        </Suspense>
      </div>
    </div>
  );
}
