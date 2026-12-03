import React from 'react';

export const metadata = {
  title: 'Terms of Service | ZEALOTS® Official Store',
  description: 'Terms and conditions governing purchases and usage on ZEALOTS®.'
};

export default function TermsPage() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-neutral-700 text-xs sm:text-sm leading-relaxed space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Legal Agreement</span>
          <h1 className="text-3xl font-black uppercase tracking-wider text-black mt-1">Terms & Conditions</h1>
          <p className="text-xs text-neutral-500 mt-1">Effective Date: November 24, 2026</p>
        </div>

        <p>
          Welcome to ZEALOTS® (zealots.com). By browsing this storefront or placing an order, you agree to comply with the terms and statutory provisions stated below.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">1. Intellectual Property & Trademark</h3>
        <p>
          The trademark ZEALOTS®, associated brand emblems, graphic assets, garment photographs, lookbook media, and software code are the exclusive intellectual property of ZEALOTS International Clothing Co. Reproduction or commercial exploitation without formal written consent is strictly prohibited.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">2. Product Descriptions & Inventory</h3>
        <p>
          We strive to represent colors and textures as accurately as digital displays permit. Because our heavyweight fabrics undergo specialized wash treatments (e.g. vintage acid wash, pigment dyes), slight nuanced variations in tone between production batches are inherent to the artisanal process.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">3. Governing Law</h3>
        <p>
          Any legal proceedings or disputes relating to transactions through ZEALOTS® are governed exclusively by the laws of India and subject to the jurisdiction of courts in Mumbai, Maharashtra.
        </p>
      </div>
    </div>
  );
}
