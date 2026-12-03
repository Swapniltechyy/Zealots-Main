'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How does the sizing work for ZEALOTS® garments?",
      a: "Our garments are designed with intentional architectural streetwear silhouettes (wide chest, dropped shoulders, and relaxed length). If you desire the signature oversized look seen in our lookbooks, select your normal size. If you prefer a more tailored or standard fit, we recommend sizing down one size."
    },
    {
      q: "What makes 450 GSM French Terry different from regular hoodie fabric?",
      a: "Most commercial hoodies use 260 to 320 GSM blended fleeces that sag and lose structural integrity. ZEALOTS® uses custom-milled 450 GSM 100% Combed French Terry Cotton. It provides significant physical weight, exceptional warmth, a structured hood that stays upright without drawstrings, and zero pilling over prolonged wear."
    },
    {
      q: "How long does shipping take?",
      a: "All domestic orders across India are dispatched within 24 hours of placement. Metro cities typically receive deliveries within 2-3 business days. Tier-2 and Tier-3 locations take 3-5 business days. Express tracking numbers are emailed as soon as the package leaves our Mumbai fulfillment center."
    },
    {
      q: "What is your Return and Exchange policy?",
      a: "We offer a 7-day hassle-free return and size exchange policy. If an item doesn't fit or meet your expectations, you can request an exchange or return via our portal. We provide door-to-door reverse pickup across 19,000+ Indian PIN codes."
    },
    {
      q: "Are the denim pants rigid or stretch?",
      a: "Our Barrel and Wide-Fit Denims are crafted from authentic 14.5 Oz 100% rigid cotton denim with zero synthetic elastane. This creates the authentic sculptural curve and puddle drape that stretch denim cannot replicate."
    },
    {
      q: "How should I wash and care for heavyweight cotton garments?",
      a: "Always wash inside-out in cold water on a delicate or gentle cycle. Do not tumble dry heavyweight French Terry or rigid denim; instead, reshape slightly and lay flat or line dry away from harsh midday sun. Warm iron inside-out if required."
    }
  ];

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Assistance & Guidance
          </span>
          <h1 className="text-3xl font-black uppercase tracking-wider text-black mt-2">
            Frequently Asked Questions
          </h1>
          <p className="text-xs text-neutral-500 mt-2">
            Everything you need to know about our fabric weights, sizing, logistics, and care.
          </p>
        </div>

        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between text-left gap-4 font-bold text-sm text-black uppercase tracking-wide hover:text-neutral-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
                </button>
                {isOpen && (
                  <p className="pt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
