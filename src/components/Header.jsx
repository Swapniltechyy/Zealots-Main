'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '../context/StoreContext';
import { Search, ShoppingBag, Menu } from 'lucide-react';

export default function Header() {
  const { 
    cartCount, 
    setIsCartDrawerOpen, 
    setIsMobileMenuOpen, 
    setIsSearchModalOpen 
  } = useStore();
  
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full z-40 sticky top-0 transition-all duration-300">
      <nav
        className={`w-full transition-all duration-300 bg-white border-b border-neutral-200 ${
          scrolled ? 'py-2 sm:py-2.5 shadow-xs' : 'py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left Side: MENU Button */}
          <div className="flex-1 flex items-center justify-start">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="group flex items-center gap-2.5 p-1 -ml-1 text-black hover:opacity-70 transition-opacity"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 stroke-[2] text-black" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-black select-none">
                Menu
              </span>
            </button>
          </div>

          {/* Middle: Official ZEALOTS® Logo from uploaded image */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <Link href="/" className="inline-block group" aria-label="ZEALOTS® Homepage">
              <Image
                src="/images/zealots-logo.png"
                alt="ZEALOTS®"
                width={280}
                height={74}
                priority
                quality={100}
                className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>
          </div>

          {/* Right Side: SEARCH and BAG */}
          <div className="flex-1 flex items-center justify-end space-x-5 sm:space-x-7 text-black">
            {/* Search */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="p-1 hover:opacity-70 transition-opacity flex items-center gap-2 text-black"
              aria-label="Search catalogue"
            >
              <Search className="w-5 h-5 stroke-[1.8]" />
              <span className="text-xs uppercase font-extrabold tracking-widest hidden sm:inline select-none">
                Search
              </span>
            </button>

            {/* Bag */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="p-1 hover:opacity-70 transition-opacity relative flex items-center gap-2 text-black"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              <span className="text-xs uppercase font-extrabold tracking-widest hidden sm:inline select-none">
                Bag
              </span>
              <span className="bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </nav>
    </header>
  );
}
