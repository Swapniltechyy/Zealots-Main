'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '../../context/StoreContext';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Lock, 
  ArrowLeft, 
  Tag, 
  CheckCircle2, 
  AlertCircle,
  Smartphone
} from 'lucide-react';
import { formatPrice } from '../../lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { 
    cart, 
    cartSubtotal, 
    cartDiscount, 
    shippingCharge, 
    cartTotal, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    addOrder,
    showToast
  } = useStore();

  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    paymentMethod: 'upi', // 'upi', 'card', 'cod', 'netbanking'
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    saveAddress: true
  });

  const [couponCode, setCouponCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(couponCode)) {
      setCouponCode('');
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Your bag is empty!', 'error');
      return;
    }

    if (!formData.email || !formData.phone || !formData.firstName || !formData.address) {
      showToast('Please complete all required shipping fields', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = addOrder({
        customer: formData,
        items: cart,
        subtotal: cartSubtotal,
        discount: cartDiscount,
        shipping: shippingCharge,
        total: cartTotal,
        paymentMethod: formData.paymentMethod
      });

      showToast('Order confirmed successfully!', 'success');
      router.push(`/order-success?orderId=${order.orderNumber}`);
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold uppercase tracking-wider text-black">Your bag is empty</h2>
        <p className="text-xs text-neutral-500 mt-2 max-w-sm">
          There are no items in your cart to checkout.
        </p>
        <Link
          href="/collections/men"
          className="mt-6 px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fafafa] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Checkout Header */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
          <Link href="/" className="font-extrabold text-2xl tracking-widest3 uppercase text-black">
            ZEALOTS<span className="text-xs font-normal">®</span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
        </div>

        {/* 2-Column Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8">
          
          {/* LEFT: Customer & Shipping & Payment Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-neutral-200 shadow-subtle space-y-8">
            
            <form onSubmit={handleSubmitOrder} className="space-y-8">
              
              {/* 1. Contact Information */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-4 flex items-center justify-between">
                  <span>1. Contact Information</span>
                  <span className="text-[11px] text-neutral-400 font-normal">Step 1 of 3</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Mobile Number (For Delivery Updates) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="pt-4 border-t border-neutral-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-4 flex items-center justify-between">
                  <span>2. Delivery Address</span>
                  <span className="text-[11px] text-neutral-400 font-normal">Step 2 of 3</span>
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        placeholder="Aditya"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Sharma"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Building name, flat number, street"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        maxLength={6}
                        required
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="pt-4 border-t border-neutral-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-4 flex items-center justify-between">
                  <span>3. Payment Selection</span>
                  <span className="text-[11px] text-neutral-400 font-normal">Step 3 of 3</span>
                </h3>

                <div className="space-y-3">
                  {/* UPI */}
                  <label className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                    formData.paymentMethod === 'upi' ? 'border-black bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                      className="mt-1 accent-black"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-black flex items-center gap-1.5">
                          <Smartphone className="w-4 h-4 text-emerald-600" /> UPI Instant (GPay / PhonePe / Paytm / BHIM)
                        </span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5">FASTEST</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Scan QR or pay directly with your UPI ID. Zero transaction charges.
                      </p>
                      {formData.paymentMethod === 'upi' && (
                        <div className="mt-3 pt-3 border-t border-neutral-200">
                          <input
                            type="text"
                            placeholder="Enter UPI ID (e.g. mobile@okhdfcbank)"
                            value={formData.upiId}
                            onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                            className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white"
                          />
                        </div>
                      )}
                    </div>
                  </label>

                  {/* Cards */}
                  <label className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                    formData.paymentMethod === 'card' ? 'border-black bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="mt-1 accent-black"
                    />
                    <div className="flex-1">
                      <span className="text-xs font-bold text-black flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4" /> Credit or Debit Card
                      </span>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Visa, MasterCard, American Express, RuPay
                      </p>
                      {formData.paymentMethod === 'card' && (
                        <div className="mt-3 pt-3 border-t border-neutral-200 space-y-2">
                          <input
                            type="text"
                            placeholder="Card Number"
                            className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="MM / YY"
                              className="px-3 py-2 text-xs border border-neutral-300 bg-white"
                            />
                            <input
                              type="text"
                              placeholder="CVV"
                              className="px-3 py-2 text-xs border border-neutral-300 bg-white"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                    formData.paymentMethod === 'cod' ? 'border-black bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="mt-1 accent-black"
                    />
                    <div>
                      <span className="text-xs font-bold text-black">
                        Cash on Delivery (COD)
                      </span>
                      <p className="text-[11px] text-neutral-500 mt-1">
                        Pay upon doorstep arrival. Cash and UPI accepted by courier agent.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Complete Order CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    'Processing Secure Order...'
                  ) : (
                    `Place Order • ${formatPrice(cartTotal)}`
                  )}
                </button>
                <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-neutral-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Guaranteed safe checkout & 7-day hassle-free exchange</span>
                </div>
              </div>

            </form>
          </div>

          {/* RIGHT: Order Summary Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 border border-neutral-200 shadow-subtle">
              <h3 className="text-sm font-bold uppercase tracking-wider text-black pb-4 border-b border-neutral-200">
                Order Summary ({cart.length} Items)
              </h3>

              {/* Item Previews */}
              <div className="divide-y divide-neutral-100 max-h-80 overflow-y-auto py-2">
                {cart.map((item) => (
                  <div key={item.id} className="py-3 flex gap-3 items-center">
                    <div className="relative w-14 h-18 bg-neutral-100 flex-shrink-0">
                      <Image
                        src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=200&q=80'}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-black truncate">{item.product.name}</h4>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        <span>Size: {item.size}</span> • <span>Qty: {item.quantity}</span>
                      </div>
                      <span className="text-xs font-bold text-black font-sans mt-1 block">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Form */}
              <div className="pt-4 border-t border-neutral-200">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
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
                    <span>Code &quot;{appliedCoupon.code}&quot; Applied</span>
                    <button onClick={removeCoupon} className="text-rose-600 font-bold hover:underline">
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Calculations */}
              <div className="pt-4 border-t border-neutral-200 space-y-2 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">{formatPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-{formatPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Shipping</span>
                  <span>{shippingCharge === 0 ? <strong className="text-emerald-700">FREE</strong> : formatPrice(shippingCharge)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-black pt-3 border-t border-neutral-200">
                  <span>Total Amount</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>

            </div>

            {/* Support Box */}
            <div className="p-4 bg-neutral-100 border border-neutral-200 text-xs text-neutral-600 space-y-1">
              <p className="font-bold text-black uppercase tracking-wider">Need assistance with your order?</p>
              <p>Email: <a href="mailto:support@zealots.com" className="underline font-medium text-black">support@zealots.com</a></p>
              <p>Hours: Mon - Sat, 10:00 AM - 7:00 PM IST</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
