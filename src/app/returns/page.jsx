import React from 'react';
import Link from 'next/link';
import { RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Returns & Exchanges | ZEALOTS® Official Store',
  description: '7-day seamless door-to-door return and size exchange policy for ZEALOTS® clothing.'
};

export default function ReturnsPage() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-neutral-700 text-xs sm:text-sm leading-relaxed space-y-8">
        
        <div className="border-b border-neutral-200 pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Client Satisfaction</span>
          <h1 className="text-3xl font-black uppercase tracking-wider text-black mt-1">Returns & Size Exchange Policy</h1>
          <p className="text-xs text-neutral-500 mt-1">7-Day Zero Hassle Exchange Guarantee</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">1. 7-Day Window</h2>
          <p>
            We take pride in our silhouettes and craftsmanship. If a garment does not fit as desired or you wish to switch colors, you may initiate an exchange or return within <strong>7 days of confirmed delivery</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">2. Condition Criteria</h2>
          <p>To qualify for a full exchange or store credit refund, returned items must fulfill the following standards:</p>
          <ul className="list-disc pl-5 space-y-1 text-neutral-600">
            <li>Garments must be unworn, unwashed, and odor-free.</li>
            <li>All original ZEALOTS® branded security tags, barcode labels, and packaging must remain attached.</li>
            <li>No alterations or surface markings.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">3. Doorstep Pickup</h2>
          <p>
            Once your request is approved, our courier agent will visit your registered delivery address to retrieve the item. Please ensure the parcel is packaged securely.
          </p>
        </section>

        <div className="p-6 bg-neutral-50 border border-neutral-200 text-center space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-black">Initiate An Exchange Now</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto">
            Ready to exchange an item for a different size? Reach out with your order number.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
          >
            Contact Client Concierge
          </Link>
        </div>

      </div>
    </div>
  );
}
