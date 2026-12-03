'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '../context/StoreContext';
import { MEN_CATEGORIES, WOMEN_CATEGORIES } from '../data/categories';
import { X, ChevronDown, ChevronRight, Heart, ShoppingBag, Search, Sparkles, Shield, HelpCircle, PackageCheck } from 'lucide-react';

import Image from 'next/image';

export default function MobileNavDrawer() {
  const { isMobileMenuOpen, setIsMobileMenuOpen, cartCount, wishlist, setIsSearchModalOpen } = useStore();
  const [menOpen, setMenOpen] = useState(true);
  const [womenOpen, setWomenOpen] = useState(false);

  if (!isMobileMenuOpen) return null;

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={closeMenu}
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pr-12">
        <div className="w-screen max-w-sm bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
          
          {/* Top Bar */}
          <div>
            <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
              <Link href="/" onClick={closeMenu} className="inline-block">
                <Image
                  src="/images/zealots-logo.png"
                  alt="ZEALOTS®"
                  width={130}
                  height={34}
                  className="h-6 w-auto object-contain"
                />
              </Link>
              <button
                onClick={closeMenu}
                className="p-1.5 text-neutral-400 hover:text-black transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Quick Action Pills */}
            <div className="p-4 grid grid-cols-2 gap-2 border-b border-neutral-100 bg-[#fafafa]">
              <button
                onClick={() => {
                  closeMenu();
                  setIsSearchModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2 bg-white border border-neutral-200 text-xs font-semibold text-neutral-800"
              >
                <Search className="w-4 h-4" /> Search
              </button>
              <Link
                href="/wishlist"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 py-2 bg-white border border-neutral-200 text-xs font-semibold text-neutral-800"
              >
                <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
              </Link>
            </div>

            {/* Navigation Sections */}
            <div className="p-4 space-y-4">
              
              {/* Men's Collection Accordion */}
              <div className="border-b border-neutral-100 pb-3">
                <div
                  onClick={() => setMenOpen(!menOpen)}
                  className="flex items-center justify-between py-2 text-sm font-bold uppercase tracking-wider text-black cursor-pointer"
                >
                  <Link href="/collections/men" onClick={closeMenu} className="hover:underline">
                    MEN&apos;S COLLECTION
                  </Link>
                  <button className="p-1">
                    {menOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>

                {menOpen && (
                  <div className="pl-3 py-1 space-y-2 border-l-2 border-neutral-200 ml-1 mt-1 text-xs text-neutral-600">
                    <Link
                      href="/collections/men"
                      onClick={closeMenu}
                      className="block font-semibold text-black hover:underline"
                    >
                      View All Men&apos;s Clothing
                    </Link>
                    {MEN_CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/collections/men?category=${cat.slug}`}
                        onClick={closeMenu}
                        className="block hover:text-black hover:underline py-0.5"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Women's Collection Accordion */}
              <div className="border-b border-neutral-100 pb-3">
                <div
                  onClick={() => setWomenOpen(!womenOpen)}
                  className="flex items-center justify-between py-2 text-sm font-bold uppercase tracking-wider text-black cursor-pointer"
                >
                  <Link href="/collections/women" onClick={closeMenu} className="hover:underline">
                    WOMEN&apos;S COLLECTION
                  </Link>
                  <button className="p-1">
                    {womenOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>

                {womenOpen && (
                  <div className="pl-3 py-1 space-y-2 border-l-2 border-neutral-200 ml-1 mt-1 text-xs text-neutral-600">
                    <Link
                      href="/collections/women"
                      onClick={closeMenu}
                      className="block font-semibold text-black hover:underline"
                    >
                      View All Women&apos;s Clothing
                    </Link>
                    {WOMEN_CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/collections/women?category=${cat.slug}`}
                        onClick={closeMenu}
                        className="block hover:text-black hover:underline py-0.5"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <div className="space-y-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-800 pt-1">
                <Link
                  href="/collections/men?filter=new"
                  onClick={closeMenu}
                  className="flex items-center justify-between py-1.5 hover:text-black"
                >
                  <span>New Arrivals</span>
                  <span className="text-[10px] bg-black text-white px-1.5 py-0.2 rounded font-bold">DROP</span>
                </Link>
                <Link
                  href="/collections/men?filter=bestseller"
                  onClick={closeMenu}
                  className="block py-1.5 hover:text-black"
                >
                  Best Sellers
                </Link>
                <Link
                  href="/track-order"
                  onClick={closeMenu}
                  className="flex items-center gap-2 py-1.5 hover:text-black text-neutral-600"
                >
                  <PackageCheck className="w-4 h-4" /> Track Your Order
                </Link>
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="flex items-center gap-2 py-1.5 text-amber-600 font-bold"
                >
                  <Shield className="w-4 h-4" /> Store Admin Dashboard
                </Link>
              </div>

            </div>
          </div>

          {/* Footer Info */}
          <div className="p-4 bg-neutral-50 border-t border-neutral-200 text-xs text-neutral-500">
            <p className="font-semibold text-neutral-900 mb-1">ZEALOTS® Flagship Store</p>
            <p className="text-[11px]">Free delivery on orders over ₹1999</p>
            <div className="mt-3 flex gap-4 text-[11px] text-neutral-400">
              <Link href="/about" onClick={closeMenu} className="hover:underline">About</Link>
              <Link href="/contact" onClick={closeMenu} className="hover:underline">Contact</Link>
              <Link href="/shipping-policy" onClick={closeMenu} className="hover:underline">Shipping</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
