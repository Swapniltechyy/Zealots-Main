import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Award, Layers } from 'lucide-react';

export const metadata = {
  title: 'About ZEALOTS® | The Streetwear Philosophy',
  description: 'The architectural ethos behind ZEALOTS®. High GSM fabrics, sculptural drapery, and honest brutalist design.'
};

export default function AboutPage() {
  return (
    <div className="w-full bg-white py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Brand Manifesto
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-black mt-2">
            The ZEALOTS® Ethos
          </h1>
          <p className="text-sm text-neutral-500 mt-3 leading-relaxed">
            Reclaiming weight, structure, and permanence in an era dominated by disposable fast fashion.
          </p>
        </div>

        {/* Feature Image */}
        <div className="relative aspect-[16/9] w-full bg-neutral-900 mb-14 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=80"
            alt="ZEALOTS® Design Atelier"
            fill
            className="object-cover opacity-80"
          />
        </div>

        {/* Body Text */}
        <div className="prose prose-neutral max-w-none text-neutral-700 text-sm leading-relaxed space-y-6">
          <h2 className="text-xl font-bold uppercase tracking-wider text-black">
            Sculptural Heavyweight Architecture
          </h2>
          <p>
            ZEALOTS® was born out of dissatisfaction with flimsy apparel that loses its silhouette after a single laundry cycle. We view garments as wearable structural forms—subtle armor crafted to enhance personal presence through weight, proportional precision, and uncompromising materiality.
          </p>
          <p>
            Our core collections center on custom-milled textiles: <strong>450 GSM combed French Terry cotton</strong>, <strong>260 GSM single jersey</strong>, and <strong>14.5 Oz rigid Japanese-spec denim</strong>. We don&apos;t cut corners with synthetic blends or lightweight fillers. When you hold a ZEALOTS® hoodie, you immediately feel the physical gravity and craftsmanship that define genuine luxury.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10 not-prose">
            <div className="p-6 bg-neutral-50 border border-neutral-200 text-center">
              <span className="text-3xl font-black font-mono text-black">01</span>
              <h4 className="text-xs font-bold uppercase tracking-wider mt-2">Custom Milled</h4>
              <p className="text-[11px] text-neutral-500 mt-1">Yarns spun exclusively to our tension specifications.</p>
            </div>
            <div className="p-6 bg-neutral-50 border border-neutral-200 text-center">
              <span className="text-3xl font-black font-mono text-black">02</span>
              <h4 className="text-xs font-bold uppercase tracking-wider mt-2">Architectural Cut</h4>
              <p className="text-[11px] text-neutral-500 mt-1">Dropped shoulders with clean vertical fall.</p>
            </div>
            <div className="p-6 bg-neutral-50 border border-neutral-200 text-center">
              <span className="text-3xl font-black font-mono text-black">03</span>
              <h4 className="text-xs font-bold uppercase tracking-wider mt-2">Zero Compromise</h4>
              <p className="text-[11px] text-neutral-500 mt-1">Pre-shrunk fibers that retain form indefinitely.</p>
            </div>
          </div>

          <h2 className="text-xl font-bold uppercase tracking-wider text-black">
            Sustainability Through Longevity
          </h2>
          <p>
            The greenest garment is the one you wear for a decade. By engineering garments with reinforced double-felled seams, heavy gauge ribbing, and timeless brutalist aesthetics, we reject the churn of micro-seasons in favor of enduring wardrobe centerpieces.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-14 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-black">
            Explore our latest drop
          </span>
          <div className="flex gap-3">
            <Link
              href="/collections/men"
              className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
            >
              Shop Men&apos;s
            </Link>
            <Link
              href="/collections/women"
              className="px-6 py-3 border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              Shop Women&apos;s
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
