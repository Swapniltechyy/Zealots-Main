'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { HERO_HOODIES, MOBILE_HERO_GARMENTS } from '../data/products';
import { ExternalLink } from 'lucide-react';
import { formatPrice } from '../lib/utils';

// Diagonal chrome rod line coordinates in stage percentage (viewBox 390 x 520)
const ROD_X1 = 13.5;
const ROD_Y1 = 4.0;
const ROD_X2 = 102.0;
const ROD_Y2 = 57.5;

function getRodY(xPct) {
  return ROD_Y1 + ((xPct - ROD_X1) / (ROD_X2 - ROD_X1)) * (ROD_Y2 - ROD_Y1);
}

export default function HeroRod() {
  const router = useRouter();
  const [activeHover, setActiveHover] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mobile horizontal scroll & drag state
  const mobileSliderRef = useRef(null);
  const rafRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const hasDragged = useRef(false);

  const handleMobileScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = mobileSliderRef.current;
      if (!el || el.clientWidth === 0) return;
      const maxIndex = MOBILE_HERO_GARMENTS.length - 1;
      const progress = Math.max(0, Math.min(maxIndex, el.scrollLeft / el.clientWidth));
      setScrollProgress(progress);
    });
  }, []);

  const handleMouseDown = (e) => {
    const el = mobileSliderRef.current;
    if (!el) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX;
    scrollStart.current = el.scrollLeft;
    el.style.scrollSnapType = 'none';
  };

  const handleMouseMove = (e) => {
    const el = mobileSliderRef.current;
    if (!isDragging.current || !el) return;
    const walk = (e.pageX - startX.current) * 1.15;
    if (Math.abs(walk) > 6) {
      hasDragged.current = true;
    }
    el.scrollLeft = scrollStart.current - walk;
  };

  const handleMouseUp = () => {
    const el = mobileSliderRef.current;
    if (!isDragging.current || !el) return;
    isDragging.current = false;
    el.style.scrollSnapType = 'x mandatory';
    const nearestIdx = Math.round(el.scrollLeft / el.clientWidth);
    el.scrollTo({ left: nearestIdx * el.clientWidth, behavior: 'smooth' });
  };

  const handleStageClick = (e) => {
    if (hasDragged.current) {
      hasDragged.current = false;
      return;
    }
    const el = mobileSliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    const activeIdx = Math.round(scrollProgress);

    // Tapping the stacked garments peeking on the right advances smoothly along the rack
    if (clickRatio > 0.78 && activeIdx < MOBILE_HERO_GARMENTS.length - 1) {
      el.scrollTo({ left: (activeIdx + 1) * el.clientWidth, behavior: 'smooth' });
      return;
    }

    const activeGarment = MOBILE_HERO_GARMENTS[activeIdx];
    if (activeGarment?.slug) {
      router.push(`/product/${activeGarment.slug}`);
    }
  };

  return (
    <section className="relative w-full bg-[#fefefe] min-h-[calc(100svh-64px)] md:min-h-[calc(100vh-68px)] flex items-start md:items-center justify-center overflow-hidden">
      
      {/* ======================================================== */}
      {/* 1. DESKTOP VIEW (md: and above) - 100% UNCHANGED         */}
      {/* ======================================================== */}
      <div className="hidden md:block w-full max-w-[1500px] mx-auto px-2 sm:px-6 py-2">
        
        {/* The Exact Composition from the Reference Image */}
        <div className="relative w-full aspect-[1024/418] max-h-[82vh] mx-auto">
          {/* Main Visual Image without duplicate logo (Logo is in Navbar) */}
          <Image
            src="/images/zealots-home-hero.jpg"
            alt="ZEALOTS® - Men's Collection | Women's Collection"
            fill
            priority
            quality={100}
            className="object-contain object-center pointer-events-none select-none"
          />

          {/* Interactive Tooltip & Click Hotspots over the 8 Hanging Hoodies */}
          <div className="absolute left-[11%] right-[11%] top-[12%] bottom-[22%] grid grid-cols-8 pointer-events-auto">
            {HERO_HOODIES.map((hoodie) => (
              <div
                key={hoodie.id}
                onMouseEnter={() => setActiveHover(hoodie)}
                onMouseLeave={() => setActiveHover(null)}
                className="relative h-full flex flex-col justify-end items-center group"
              >
                {/* Clickable link to hoodie product page */}
                <Link
                  href={`/product/${hoodie.slug}`}
                  className="absolute inset-0 z-20 cursor-pointer"
                  title={`View ${hoodie.name}`}
                  aria-label={hoodie.name}
                />

                {/* Floating Interactive Tooltip */}
                {activeHover?.id === hoodie.id && (
                  <div className="absolute bottom-6 z-30 bg-black/95 text-white p-3 shadow-2xl rounded-none w-44 text-left animate-slide-up border border-neutral-700 pointer-events-auto">
                    <div className="flex items-center justify-between text-[10px] text-neutral-400 uppercase tracking-widest font-mono">
                      <span>{hoodie.gsm}</span>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: hoodie.color }} />
                    </div>
                    <h4 className="text-xs font-bold text-white mt-1 leading-snug truncate">
                      {hoodie.name}
                    </h4>
                    <div className="mt-2 flex items-center justify-between pt-1.5 border-t border-neutral-800">
                      <span className="text-xs font-bold text-neutral-200">
                        {formatPrice(hoodie.price)}
                      </span>
                      <Link
                        href={`/product/${hoodie.slug}`}
                        className="text-[10px] font-bold uppercase tracking-wider text-amber-400 hover:underline flex items-center gap-0.5"
                      >
                        View <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Clickable Redirect Link for Men's Collection */}
          <Link
            href="/collections/men"
            className="absolute left-[32.7%] top-[81.5%] w-[15.8%] h-[7.5%] rounded-sm cursor-pointer z-30 group flex items-center justify-center pointer-events-auto"
            title="Explore Men's Collection"
            aria-label="Men's Collection"
          >
            <span className="sr-only">Men&apos;s Collection</span>
            {/* Subtle interactive hover indicator directly matching typography */}
            <span className="absolute bottom-0 inset-x-1 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center opacity-85" />
          </Link>

          {/* Clickable Redirect Link for Women's Collection */}
          <Link
            href="/collections/women"
            className="absolute left-[50.2%] top-[81.5%] w-[18.5%] h-[7.5%] rounded-sm cursor-pointer z-30 group flex items-center justify-center pointer-events-auto"
            title="Explore Women's Collection"
            aria-label="Women's Collection"
          >
            <span className="sr-only">Women&apos;s Collection</span>
            {/* Subtle interactive hover indicator directly matching typography */}
            <span className="absolute bottom-0 inset-x-1 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center opacity-85" />
          </Link>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. MOBILE VIEW (Below md / < 768px)                      */}
      {/* Diagonal chrome rail with 8 scrollable stacked garments  */}
      {/* ======================================================== */}
      <div className="block md:hidden w-full pt-3 pb-7 select-none">
        <div
          className="relative w-full max-w-[440px] mx-auto aspect-[390/520] overflow-hidden"
          style={{ maxHeight: 'calc(100svh - 130px)' }}
        >
          {/* Diagonal Chrome Clothing Rail (feathered top-left fade) */}
          <svg
            viewBox="0 0 390 520"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="zealotsChromeRod" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#666b71" />
                <stop offset="16%" stopColor="#d2d7dc" />
                <stop offset="34%" stopColor="#ffffff" />
                <stop offset="48%" stopColor="#b9bfc6" />
                <stop offset="65%" stopColor="#35393f" />
                <stop offset="82%" stopColor="#1e2126" />
                <stop offset="93%" stopColor="#9da3aa" />
                <stop offset="100%" stopColor="#585d63" />
              </linearGradient>
              <linearGradient id="zealotsRodFadeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="black" stopOpacity="0" />
                <stop offset="11%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="1" />
              </linearGradient>
              <mask id="zealotsRodFadeMask">
                <rect x="0" y="-20" width="540" height="40" fill="url(#zealotsRodFadeGrad)" />
              </mask>
              <filter id="zealotsRodBlur" x="-10%" y="-80%" width="120%" height="260%">
                <feGaussianBlur stdDeviation="2.2" />
              </filter>
            </defs>

            <g transform="translate(52.65, 20.8) rotate(39.01)" mask="url(#zealotsRodFadeMask)">
              <rect
                x="4"
                y="3.5"
                width="520"
                height="5.5"
                rx="2.75"
                fill="rgba(0,0,0,0.12)"
                filter="url(#zealotsRodBlur)"
              />
              <rect
                x="0"
                y="-4.2"
                width="525"
                height="8.4"
                rx="4.2"
                fill="url(#zealotsChromeRod)"
              />
            </g>
          </svg>

          {/* 8 Layered Hanging Garments Following the Diagonal Rod */}
          <div className="absolute inset-0 pointer-events-none">
            {MOBILE_HERO_GARMENTS.map((garment, idx) => {
              const delta = idx - scrollProgress;
              if (delta <= -1.25 || delta >= 4.9) return null;

              const isPast = delta < 0;
              const hookXPct = isPast ? 41.5 + delta * 30.0 : 41.5 + delta * 6.5;
              const hookYPct = getRodY(hookXPct);
              const scale = isPast
                ? Math.max(0.86, 1 + delta * 0.08)
                : Math.max(0.68, 1 - delta * 0.085);
              const opacity = isPast
                ? Math.max(0, 1 + delta * 1.35)
                : delta > 4.0
                  ? Math.max(0, 1 - (delta - 4.0) / 0.85)
                  : 1;
              const brightness = isPast ? 1 : Math.max(0.84, 1 - delta * 0.035);
              const zIndex = isPast ? 38 : 35 - Math.round(delta * 4);

              return (
                <div
                  key={garment.id}
                  style={{
                    left: `${hookXPct}%`,
                    top: `${hookYPct}%`,
                    width: '88%',
                    aspectRatio: '900 / 1120',
                    transform: `translate(-50%, -4.286%) scale(${scale})`,
                    transformOrigin: '50% 4.286%',
                    opacity,
                    zIndex,
                    filter: `drop-shadow(-3px 6px 10px rgba(0, 0, 0, 0.09)) brightness(${brightness})`,
                    willChange: 'transform, opacity, left, top'
                  }}
                  className="absolute pointer-events-none select-none"
                >
                  <Image
                    src={garment.image}
                    alt={garment.name}
                    fill
                    sizes="(max-width: 768px) 88vw, 390px"
                    priority={idx < 4}
                    className="object-contain pointer-events-none select-none"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>

          {/* Transparent Horizontal Scroll Track (Swipe, Drag, or Wheel across 8 Garments) */}
          <div
            ref={mobileSliderRef}
            onScroll={handleMobileScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={handleStageClick}
            className="absolute inset-0 z-40 overflow-x-auto snap-x snap-mandatory flex touch-pan-x no-scrollbar cursor-grab active:cursor-grabbing"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
            aria-label="Scrollable garment rack"
          >
            {MOBILE_HERO_GARMENTS.map((garment) => (
              <div
                key={garment.id}
                className="w-full h-full flex-shrink-0 snap-center"
                aria-label={garment.name}
              />
            ))}
          </div>
        </div>

        {/* Centered Collection Links Directly Below the Garments */}
        <div className="mt-2 flex items-center justify-center gap-3.5 text-[15px] font-bold tracking-tight text-black">
          <Link
            href="/collections/men"
            className="hover:text-neutral-600 transition-colors py-1 px-1"
          >
            Men&rsquo;s Collection
          </Link>
          <span className="text-neutral-800 font-normal select-none">|</span>
          <Link
            href="/collections/women"
            className="hover:text-neutral-600 transition-colors py-1 px-1"
          >
            Women&rsquo;s Collection
          </Link>
        </div>
      </div>

    </section>
  );
}
