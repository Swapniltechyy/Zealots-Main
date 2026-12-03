import React from 'react';
import { Truck, ShieldCheck, Clock, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Shipping Policy | ZEALOTS® Official Store',
  description: 'Shipping timelines, courier partners, and free delivery thresholds for ZEALOTS® orders.'
};

export default function ShippingPolicyPage() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-neutral-700 text-xs sm:text-sm leading-relaxed space-y-8">
        
        <div className="border-b border-neutral-200 pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Logistics Policy</span>
          <h1 className="text-3xl font-black uppercase tracking-wider text-black mt-1">Shipping & Delivery Policy</h1>
          <p className="text-xs text-neutral-500 mt-1">Last updated: November 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">1. Domestic Delivery Across India</h2>
          <p>
            ZEALOTS® partners with leading air express logistics carriers including BlueDart, Delhivery, and DTDC to guarantee rapid, secure transportation of your orders.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-neutral-600">
            <li><strong>Complimentary Shipping:</strong> Granted automatically on all domestic orders valued at ₹1,999 or above.</li>
            <li><strong>Standard Flat Rate:</strong> A flat ₹150 nominal shipping and handling fee is applied to orders under ₹1,999.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">2. Dispatch & Transit Durations</h2>
          <p>
            Orders placed before 2:00 PM IST on business days are dispatched on the same day from our Mumbai fulfillment center.
          </p>
          <div className="p-4 bg-neutral-50 border border-neutral-200 space-y-2">
            <p>• <strong>Metro Cities (Mumbai, Delhi NCR, Bengaluru, Chennai, Kolkata, Hyderabad):</strong> 2 to 3 Business Days.</p>
            <p>• <strong>Tier-2 & Regional Towns:</strong> 3 to 5 Business Days.</p>
            <p>• <strong>North-East & Island Destinations:</strong> 5 to 7 Business Days.</p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-black">3. Order Tracking</h2>
          <p>
            Upon courier handover, an automated tracking SMS and email containing your live Air Waybill (AWB) number are generated. You can also monitor your package directly through our dedicated <a href="/track-order" className="underline font-bold text-black">Track Order</a> page.
          </p>
        </section>

      </div>
    </div>
  );
}
