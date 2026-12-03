'use client';

import React, { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Package, Home, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../lib/utils';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'ZLT-948102';
  const { orders } = useStore();

  const currentOrder = orders.find((o) => o.orderNumber === orderId) || orders[0];

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  }, []);

  return (
    <div className="bg-white p-8 sm:p-12 border border-neutral-200 shadow-premium text-center">
      <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-200">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
        Order Confirmed & Placed
      </span>

      <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-black mt-3">
        Thank you for your order
      </h1>

      <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-md mx-auto">
        Your ZEALOTS® pieces are being prepared at our fulfillment archive. A confirmation receipt has been dispatched to your email.
      </p>

      {/* Order Details Card */}
      <div className="mt-8 p-6 bg-[#fafafa] border border-neutral-200 text-left space-y-3 text-xs">
        <div className="flex justify-between border-b border-neutral-200 pb-3">
          <span className="text-neutral-500 uppercase tracking-wider font-semibold">Order ID</span>
          <span className="font-mono font-bold text-black text-sm">{orderId}</span>
        </div>

        <div className="flex justify-between border-b border-neutral-200 pb-3">
          <span className="text-neutral-500 uppercase tracking-wider font-semibold">Estimated Delivery</span>
          <span className="font-semibold text-black flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-neutral-600" /> In 2-3 Business Days
          </span>
        </div>

        <div className="flex justify-between border-b border-neutral-200 pb-3">
          <span className="text-neutral-500 uppercase tracking-wider font-semibold">Payment Status</span>
          <span className="font-bold text-emerald-700">Verified & Approved</span>
        </div>

        {currentOrder && (
          <div className="flex justify-between pt-1">
            <span className="text-neutral-500 uppercase tracking-wider font-semibold">Order Total</span>
            <span className="font-bold text-black text-sm font-sans">{formatPrice(currentOrder.total)}</span>
          </div>
        )}
      </div>

      {/* Action CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" /> Return to Homepage
        </Link>

        <Link
          href="/track-order"
          className="w-full sm:w-auto px-6 py-3.5 border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          <Package className="w-4 h-4" /> Track Your Shipment
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="w-full bg-[#fbfbfb] min-h-[80vh] py-16 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto px-4">
        <Suspense fallback={<div className="text-center py-20 text-xs uppercase font-bold text-neutral-400">Loading Confirmation...</div>}>
          <OrderSuccessContent />
        </Suspense>
      </div>
    </div>
  );
}
