'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="w-full bg-white min-h-[70vh] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-neutral-200 pb-6 mb-8 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Personal Registry
          </span>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-black mt-1">
            Your Wishlist ({wishlist.length})
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Curated archive items saved for later purchase.
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4 text-neutral-400">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold uppercase tracking-wider text-black">
              Your wishlist is currently empty
            </h3>
            <p className="text-xs text-neutral-500 mt-1 mb-6">
              Browse our latest streetwear collections and tap the heart icon on any piece to save it here.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/collections/men"
                className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
              >
                Explore Men&apos;s Drops
              </Link>
              <Link
                href="/collections/women"
                className="px-6 py-3 border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                Explore Women&apos;s Drops
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
