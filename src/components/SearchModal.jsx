'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '../context/StoreContext';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { formatPrice } from '../lib/utils';

export default function SearchModal() {
  const { isSearchModalOpen, setIsSearchModalOpen, products } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchTerm('');
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const popularSearches = [
    'Oversized Hoodies',
    '450 GSM',
    'Barrel Denim',
    'Vintage Black',
    'Cropped Tee',
    'Linen Shirts',
    'Co-ord Sets'
  ];

  const filteredProducts = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.fabric?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.colorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.gsm?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSearchModalOpen(false)}
      />

      <div className="relative min-h-screen px-4 flex items-start justify-center pt-16 sm:pt-24 pb-12">
        <div className="relative bg-white w-full max-w-3xl shadow-2xl overflow-hidden border border-neutral-200">
          
          {/* Search Header */}
          <div className="p-4 sm:p-6 border-b border-neutral-200 flex items-center gap-3">
            <Search className="w-5 h-5 text-neutral-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search heavyweight tees, 450 GSM hoodies, barrel denims..."
              className="w-full text-base sm:text-lg font-medium text-black placeholder:text-neutral-400 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs text-neutral-400 hover:text-black uppercase tracking-wider font-semibold mr-2"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsSearchModalOpen(false)}
              className="p-1 text-neutral-400 hover:text-black"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Popular Tag suggestions */}
          {!searchTerm && (
            <div className="p-6 bg-[#fafafa]">
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 block mb-3">
                Trending Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="px-3 py-1.5 bg-white border border-neutral-200 text-xs font-medium text-neutral-700 hover:border-black hover:text-black transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Area */}
          {searchTerm.trim() && (
            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  {filteredProducts.length} Results Found
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-semibold text-neutral-700">No products matching &ldquo;{searchTerm}&rdquo;</p>
                  <p className="text-xs text-neutral-400 mt-1">Try searching for &quot;Hoodies&quot;, &quot;Denim&quot;, or &quot;Oversized&quot;.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setIsSearchModalOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-neutral-50 transition-colors border border-transparent hover:border-neutral-200"
                    >
                      <div className="relative w-16 h-20 bg-neutral-100 flex-shrink-0">
                        <Image
                          src={product.images?.[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=200&q=80'}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                          {product.category}
                        </span>
                        <h4 className="text-xs font-bold text-black truncate mt-0.5">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-black">
                            {formatPrice(product.price)}
                          </span>
                          {product.gsm && (
                            <span className="text-[9px] bg-neutral-100 px-1 py-0.5 font-mono text-neutral-600">
                              {product.gsm}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
