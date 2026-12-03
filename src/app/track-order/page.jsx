'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '../../context/StoreContext';
import { Package, Search, Truck, CheckCircle2, Clock, MapPin, ArrowRight } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

export default function TrackOrderPage() {
  const { orders } = useStore();
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearched(true);
    const clean = query.trim().toUpperCase();

    // Check store context orders first
    const matched = orders.find(
      (o) => o.orderNumber.toUpperCase() === clean || o.customer?.phone?.includes(clean)
    );

    if (matched) {
      setSearchResult(matched);
    } else {
      // Mock tracking generator for demonstration
      setSearchResult({
        orderNumber: clean.startsWith('ZLT-') ? clean : `ZLT-${clean.slice(0, 6)}`,
        status: 'In Transit',
        createdAt: 'Yesterday, 4:30 PM',
        expectedDelivery: 'Tomorrow by 7:00 PM',
        carrier: 'BlueDart Express Air (AWB: 884910248)',
        destination: 'Mumbai, Maharashtra',
        timeline: [
          { status: 'Order Confirmed', time: 'Yesterday, 4:30 PM', done: true },
          { status: 'Quality Inspected & Packed', time: 'Yesterday, 8:15 PM', done: true },
          { status: 'Dispatched from Mumbai Central Hub', time: 'Today, 6:00 AM', done: true },
          { status: 'In Transit to Destination Hub', time: 'Today, 2:45 PM', done: true },
          { status: 'Out for Doorstep Delivery', time: 'Pending', done: false }
        ]
      });
    }
  };

  return (
    <div className="w-full bg-[#fbfbfb] min-h-[75vh] py-14">
      <div className="max-w-2xl mx-auto px-4">
        
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Logistics & Delivery
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-black mt-1">
            Track Your Shipment
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Enter your 6-digit Order ID (e.g. ZLT-123456) or your mobile number.
          </p>
        </div>

        {/* Search Input Box */}
        <form onSubmit={handleTrack} className="bg-white p-4 sm:p-6 border border-neutral-200 shadow-subtle flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. ZLT-948102 or 9876543210"
              className="w-full pl-10 pr-3 py-3 text-xs border border-neutral-300 uppercase font-semibold focus:outline-none focus:border-black"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
          >
            Track Order <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Results Card */}
        {searched && searchResult && (
          <div className="mt-8 bg-white p-6 border border-neutral-200 shadow-premium animate-slide-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-200 gap-2">
              <div>
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Order Reference</span>
                <h3 className="text-base font-extrabold text-black font-mono">{searchResult.orderNumber}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-emerald-800 uppercase bg-emerald-50 px-2 py-1 border border-emerald-200">
                  {searchResult.status || 'In Transit'}
                </span>
              </div>
            </div>

            <div className="py-4 text-xs space-y-2 border-b border-neutral-100">
              <div className="flex justify-between">
                <span className="text-neutral-500">Carrier Partner:</span>
                <span className="font-semibold text-black">{searchResult.carrier || 'BlueDart Express Air'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Expected Delivery:</span>
                <span className="font-bold text-black">{searchResult.expectedDelivery || 'In 2 Business Days'}</span>
              </div>
            </div>

            {/* Tracking Milestones */}
            <div className="pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-4">
                Shipment Progress Timeline
              </h4>

              <div className="space-y-6 relative pl-6 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                {(searchResult.timeline || [
                  { status: 'Order Verified', time: 'Yesterday', done: true },
                  { status: 'Quality Audit Passed', time: 'Yesterday', done: true },
                  { status: 'Dispatched via Express Courier', time: 'Today', done: true },
                  { status: 'Out for Delivery', time: 'Pending', done: false }
                ]).map((step, idx) => (
                  <div key={idx} className="relative flex items-start gap-3">
                    <span className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                      step.done ? 'bg-black text-white' : 'bg-neutral-200 text-neutral-500'
                    }`}>
                      {step.done ? '✓' : ''}
                    </span>
                    <div>
                      <h5 className={`text-xs font-bold ${step.done ? 'text-black' : 'text-neutral-400'}`}>
                        {step.status}
                      </h5>
                      <span className="text-[11px] text-neutral-400 font-mono">{step.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
