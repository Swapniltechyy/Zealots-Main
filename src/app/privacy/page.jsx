import React from 'react';

export const metadata = {
  title: 'Privacy Policy | ZEALOTS® Official Store',
  description: 'How ZEALOTS® protects and handles your personal information.'
};

export default function PrivacyPage() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-neutral-700 text-xs sm:text-sm leading-relaxed space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Legal Compliance</span>
          <h1 className="text-3xl font-black uppercase tracking-wider text-black mt-1">Privacy Policy</h1>
          <p className="text-xs text-neutral-500 mt-1">Effective Date: November 24, 2026</p>
        </div>

        <p>
          At ZEALOTS®, we take your digital privacy with utmost seriousness. This document outlines the information we collect, how it is utilized to process your transactions, and the strict safeguards in place to protect your identity.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">1. Data We Collect</h3>
        <p>
          When you place an order or interact with our storefront, we collect necessary contact and shipping credentials: full name, shipping destination, phone number, email address, and order selections.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">2. Payment Security</h3>
        <p>
          We do NOT store or inspect your raw credit card numbers or banking passwords. All monetary settlements are routed via PCI-DSS certified Indian banking gateways with multi-factor OTP verification.
        </p>

        <h3 className="text-sm font-bold uppercase tracking-wider text-black pt-2">3. Zero Third-Party Sale</h3>
        <p>
          We will never monetize, lease, or distribute your email or phone credentials to third-party ad networks. Your data is used exclusively to dispatch orders and deliver drop updates.
        </p>
      </div>
    </div>
  );
}
