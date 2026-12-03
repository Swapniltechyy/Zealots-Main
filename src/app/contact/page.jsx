'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been sent to client services', 'success');
  };

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Client Services
          </span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-wider text-black mt-2">
            Get In Touch
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Have questions about product sizing, custom bulk orders, or order status? Our concierge team is here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Contact Details */}
          <div className="md:col-span-5 space-y-6">
            <div className="p-6 bg-[#fafafa] border border-neutral-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-black">
                Concierge Archive
              </h3>

              <div className="space-y-3 text-xs text-neutral-600">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">Direct Inquiries</span>
                    <a href="mailto:support@zealots.com" className="hover:underline text-neutral-700">support@zealots.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">Telephone Support</span>
                    <span>+91 (022) 8490-2810</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">Support Operating Hours</span>
                    <span>Monday – Saturday: 10:00 AM – 7:00 PM IST</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">Design Atelier & Fulfillment Hub</span>
                    <span>ZEALOTS® Studio, Lower Parel Industrial Estate, Mumbai 400013, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border border-neutral-200 text-xs text-neutral-600">
              <p className="font-bold text-black uppercase mb-1">Exchange or Return Inquiry?</p>
              <p className="leading-relaxed">
                For rapid automated size exchange processing, please navigate to our <a href="/returns" className="font-bold text-black underline">Returns Portal</a>.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 border border-neutral-200 shadow-subtle">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold uppercase tracking-wider text-black">Message Dispatched</h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Thank you for reaching out. A dedicated specialist will reply within 4 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Kabir Sen"
                      className="w-full px-3.5 py-2.5 border border-neutral-300 focus:outline-none focus:border-black font-medium"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="kabir@example.com"
                      className="w-full px-3.5 py-2.5 border border-neutral-300 focus:outline-none focus:border-black font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Sizing inquiry / Order #ZLT-123456"
                    className="w-full px-3.5 py-2.5 border border-neutral-300 focus:outline-none focus:border-black font-medium"
                  />
                </div>

                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we assist you today?"
                    className="w-full px-3.5 py-2.5 border border-neutral-300 focus:outline-none focus:border-black font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Dispatch Inquiry
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
