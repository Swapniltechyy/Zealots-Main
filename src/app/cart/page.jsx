'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '../../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, Truck } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartDiscount,
    shippingCharge,
    cartTotal,
    cartCount,
    amountToFreeShipping,
    qualifiesForFreeShipping,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    couponError
  } = useStore();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  const progressPercent = Math.min(100, Math.round(((1999 - amountToFreeShipping) / 1999) * 100));

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-black uppercase tracking-wider text-black">Your Shopping Bag is Empty</h2>
        <p className="text-xs text-neutral-500 mt-2 max-w-sm">
          Discover our 450 GSM French Terry drop and luxury essentials.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/collections/men"
            className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
          >
            Shop Men&apos;s Drops
          </Link>
          <Link
            href="/collections/women"
            className="px-6 py-3 border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Shop Women&apos;s Drops
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fbfbfb] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-neutral-200 pb-6 mb-8 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Order Bag</span>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-black mt-1">
              Shopping Bag ({cartCount})
            </h1>
          </div>
          <Link
            href="/collections/men"
            className="text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-black underline"
          >
            Continue Browsing
          </Link>
        </div>

        {/* Free Shipping Alert */}
        <div className="bg-white p-4 border border-neutral-200 mb-8 max-w-3xl">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-black" />
              {qualifiesForFreeShipping ? (
                <span className="text-emerald-700">Congratulations! You&apos;ve unlocked FREE Express Shipping.</span>
              ) : (
                <span>Add <strong>{formatPrice(amountToFreeShipping)}</strong> more to get FREE Express Shipping</span>
              )}
            </span>
            <span className="text-neutral-500 font-mono">{progressPercent}%</span>
          </div>
          <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${qualifiesForFreeShipping ? 'bg-emerald-600' : 'bg-black'}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Items Table */}
          <div className="lg:col-span-8 bg-white border border-neutral-200 shadow-subtle p-6">
            <div className="divide-y divide-neutral-100">
              {cart.map((item) => (
                <div key={item.id} className="py-6 flex gap-4 first:pt-0 last:pb-0">
                  <div className="relative w-24 h-32 bg-neutral-100 flex-shrink-0">
                    <Image
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=300&q=80'}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="text-sm font-bold text-black hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-neutral-500 mt-1 space-x-3">
                        <span>Size: <strong className="text-black">{item.size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-black">{item.color}</strong></span>
                        {item.product.gsm && (
                          <>
                            <span>•</span>
                            <span className="font-mono bg-neutral-100 px-1 py-0.5">{item.product.gsm}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                      <div className="flex items-center border border-neutral-300">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-neutral-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center font-bold text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-neutral-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-black font-sans">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calculations Box */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-neutral-200 shadow-subtle p-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-black pb-3 border-b border-neutral-200">
                Order Summary
              </h3>

              {/* Coupon */}
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 text-xs border border-neutral-300 uppercase font-semibold focus:outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800"
                  >
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div className="mt-2 flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 p-2 border border-emerald-200">
                    <span>{appliedCoupon.code} applied</span>
                    <button onClick={removeCoupon} className="text-rose-600 font-bold hover:underline">
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-2 text-xs text-neutral-600 pt-2 border-t border-neutral-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">{formatPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingCharge === 0 ? <strong className="text-emerald-700">FREE</strong> : formatPrice(shippingCharge)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-black pt-3 border-t border-neutral-200">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 transition-colors block"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
