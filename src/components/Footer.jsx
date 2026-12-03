'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '../context/StoreContext';
import { ArrowRight, CheckCircle2, Instagram, Twitter, ShieldCheck, RefreshCw, Truck } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      showToast('Subscribed to ZEALOTS® Drop Alerts', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-[#0a0a0a] text-white border-t border-neutral-900 py-16">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-black text-2xl tracking-widest3 uppercase text-white">
                ZEALOTS<span className="text-xs font-normal align-top ml-1">®</span>
              </span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Contemporary streetwear architecture crafted without compromise. We focus on heavy drapery, custom-milled fibers, and sculptural oversized fits designed to outlast transient fashion cycles.
            </p>
            
            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 block mb-2">
                Join the Drop Registry
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-neutral-900 px-3 py-2 border border-emerald-900">
                  <CheckCircle2 className="w-4 h-4" /> You will receive VIP early drop invitations.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 bg-neutral-900 border border-neutral-800 text-xs px-3.5 py-2.5 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500"
                  />
                  <button
                    type="submit"
                    className="bg-white text-black px-4 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Men's Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-neutral-300">
              Men&apos;s Collection
            </h5>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><Link href="/collections/men?category=oversized-hoodies" className="hover:text-white transition-colors">Oversized Hoodies (450 GSM)</Link></li>
              <li><Link href="/collections/men?category=oversized-tees" className="hover:text-white transition-colors">Oversized Heavy Tees</Link></li>
              <li><Link href="/collections/men?category=baggy-barrel-denim" className="hover:text-white transition-colors">Barrel & Baggy Denim</Link></li>
              <li><Link href="/collections/men?category=pants-coord-sets" className="hover:text-white transition-colors">Pants & Co-ord Sets</Link></li>
              <li><Link href="/collections/men?category=linen-shirts" className="hover:text-white transition-colors">Pure Linen Shirts</Link></li>
              <li><Link href="/collections/men?category=twill-jackets" className="hover:text-white transition-colors">Twill & Denim Jackets</Link></li>
            </ul>
          </div>

          {/* Women's Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-neutral-300">
              Women&apos;s Collection
            </h5>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><Link href="/collections/women?category=oversized-hoodies" className="hover:text-white transition-colors">Cocoon Oversized Hoodies</Link></li>
              <li><Link href="/collections/women?category=cropped-tees" className="hover:text-white transition-colors">Heavy Boxy Cropped Tees</Link></li>
              <li><Link href="/collections/women?category=baggy-barrel-denim" className="hover:text-white transition-colors">High-Rise Barrel Denim</Link></li>
              <li><Link href="/collections/women?category=pants-coord-sets" className="hover:text-white transition-colors">Tailored Co-ord Sets</Link></li>
              <li><Link href="/collections/women?category=linen-shirts" className="hover:text-white transition-colors">Relaxed Linen Overshirts</Link></li>
              <li><Link href="/collections/women?category=cotton-pants" className="hover:text-white transition-colors">Pleated Wide Trousers</Link></li>
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-neutral-300">
              Client Support
            </h5>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Returns & Exchange</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About ZEALOTS®</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/admin" className="text-amber-400 hover:text-amber-300 font-semibold">Admin Dashboard</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="mt-14 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} ZEALOTS® International Clothing Co. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
