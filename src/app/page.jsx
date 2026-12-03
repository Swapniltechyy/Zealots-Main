'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import HeroRod from '../components/HeroRod';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

export default function HomePage() {
  const { products } = useStore();

  const featuredBestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="w-full bg-[#fefefe]">
      {/* 1. HERO SECTION (Clean, seamless presentation matching reference image with redirect links) */}
      <HeroRod />

      {/* 2. INFINITE STREETWEAR TICKER MARQUEE */}
      <div className="w-full bg-black text-white py-3 overflow-hidden border-y border-neutral-900 select-none">
        <div className="animate-marquee whitespace-nowrap flex gap-8 text-xs font-extrabold uppercase tracking-widest3">
          <span>450 GSM CUSTOM MILLED FRENCH TERRY</span>
          <span>•</span>
          <span>CURVED BARREL SILHOUETTES</span>
          <span>•</span>
          <span>260 GSM LUXURY JERSEY COTTON</span>
          <span>•</span>
          <span>PURE EUROPEAN FLAX LINEN</span>
          <span>•</span>
          <span>DROP-SHOULDER ARCHITECTURE</span>
          <span>•</span>
          <span>ZEALOTS® OFFICIAL ARCHIVE</span>
          <span>•</span>
          <span>450 GSM CUSTOM MILLED FRENCH TERRY</span>
          <span>•</span>
          <span>CURVED BARREL SILHOUETTES</span>
          <span>•</span>
          <span>260 GSM LUXURY JERSEY COTTON</span>
          <span>•</span>
          <span>PURE EUROPEAN FLAX LINEN</span>
          <span>•</span>
          <span>DROP-SHOULDER ARCHITECTURE</span>
          <span>•</span>
          <span>ZEALOTS® OFFICIAL ARCHIVE</span>
        </div>
      </div>

      {/* 3. DUAL EDITORIAL COLLECTION SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Men's Card */}
          <Link
            href="/collections/men"
            className="group relative h-[480px] sm:h-[560px] overflow-hidden bg-neutral-900 flex flex-col justify-end p-8 sm:p-12 text-white"
          >
            <Image
              src="/images/mens-collection-model.jpg"
              alt="Men's Streetwear Collection"
              fill
              className="object-cover object-center opacity-75 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            
            <div className="relative z-10 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Architectural Menswear
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wider">
                Men&apos;s Collection
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-sm">
                450 GSM French Terry hoodies, barrel fit 14.5 Oz denim, and tailored workwear jackets.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:translate-x-1 transition-transform">
                  Explore Men&apos;s Drops <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Women's Card */}
          <Link
            href="/collections/women"
            className="group relative h-[480px] sm:h-[560px] overflow-hidden bg-neutral-900 flex flex-col justify-end p-8 sm:p-12 text-white"
          >
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
              alt="Women's Streetwear Collection"
              fill
              className="object-cover object-center opacity-75 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Sculptural Womenswear
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wider">
                Women&apos;s Collection
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-sm">
                Cocoon hoodies, boxy 240 GSM crop tees, high-rise barrel pants, and fluid sets.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:translate-x-1 transition-transform">
                  Explore Women&apos;s Drops <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* 4. BEST SELLERS SECTION (Funtroo Product Grid Style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-neutral-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-400">
              Curated Staples
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-black mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/collections/men?filter=bestseller"
            className="text-xs font-bold uppercase tracking-widest text-black hover:text-neutral-600 flex items-center gap-1.5 transition-colors"
          >
            View All Best Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {featuredBestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>



      {/* 6. NEW ARRIVALS DROP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-black text-white px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase mb-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> New Drop Live
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-black">
              Fresh Arrivals
            </h2>
          </div>
          <Link
            href="/collections/men?filter=new"
            className="text-xs font-bold uppercase tracking-widest text-black hover:text-neutral-600 flex items-center gap-1.5 transition-colors"
          >
            Shop Full Drop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. VERIFIED CLIENT COMMUNITY & REVIEWS */}
      <section className="w-full bg-[#111111] text-white py-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                Community Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-white mt-1">
                Rated 4.9/5 by 12,000+ Patrons
              </h2>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
              <span className="text-sm font-bold text-white ml-2">4.9 Overall Score</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed italic">
                &ldquo;The 450 GSM French Terry hoodie is literally unbeatable. The hood stands up on its own without drooping, and the washed charcoal finish looks straight off a Milan runway.&rdquo;
              </p>
              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-[11px]">
                <strong className="text-white">Arjun K., Mumbai</strong>
                <span className="text-emerald-400 font-medium">Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed italic">
                &ldquo;The barrel denim pants fit like a dream. The curved outer seam gives such an effortless puddle drape over low-top sneakers. ZEALOTS has set the bar high.&rdquo;
              </p>
              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-[11px]">
                <strong className="text-white">Rhea S., Bengaluru</strong>
                <span className="text-emerald-400 font-medium">Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed italic">
                &ldquo;Ordered on Tuesday, arrived in Delhi on Thursday. The 260 GSM vintage black tee has that heavy boxy silhouette that doesn&apos;t shrink or warp after washing.&rdquo;
              </p>
              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-[11px]">
                <strong className="text-white">Vikram M., Delhi NCR</strong>
                <span className="text-emerald-400 font-medium">Verified Buyer</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}