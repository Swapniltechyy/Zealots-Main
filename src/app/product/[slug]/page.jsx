'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '../../../context/StoreContext';
import ProductCard from '../../../components/ProductCard';
import { 
  Heart, 
  ShoppingBag, 
  Ruler, 
  Truck, 
  RefreshCw, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Check, 
  MapPin, 
  Share2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { formatPrice } from '../../../lib/utils';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { products, addToCart, toggleWishlist, isWishlisted, showToast } = useStore();

  const product = products.find((p) => p.slug === params.slug) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[1] || product?.sizes?.[0] || 'L');
  const [selectedColor, setSelectedColor] = useState(product?.colorName || product?.colors?.[0]?.name || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeUnit, setSizeUnit] = useState('in'); // 'in' or 'cm'

  // Pincode checker state
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);

  // Accordion open states
  const [accordion, setAccordion] = useState({
    details: true,
    fabric: false,
    care: false,
    shipping: false
  });

  const toggleAccordion = (key) => {
    setAccordion((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6 || isNaN(pincode)) {
      setPincodeStatus({
        success: false,
        message: 'Please enter a valid 6-digit Indian PIN code.'
      });
      return;
    }
    const days = Math.floor(Math.random() * 2) + 2;
    setPincodeStatus({
      success: true,
      message: `Express Delivery in ${days} business days. Cash on delivery available.`
    });
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    router.push('/checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on ZEALOTS®`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard', 'info');
    }
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.gender === product.gender))
    .slice(0, 4);

  const wishlisted = isWishlisted(product.id);

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80'];

  return (
    <div className="w-full bg-white pb-24">
      {/* Breadcrumb Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-neutral-400 border-b border-neutral-100 flex items-center gap-2">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/collections/${product.gender}`} className="hover:text-black uppercase transition-colors">
          {product.gender}&apos;s Collection
        </Link>
        <span>/</span>
        <span className="text-black font-semibold truncate max-w-xs">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          
          {/* LEFT: Image Gallery (Thumbnails + Main View) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 items-start">
            
            {/* Thumbnail Column */}
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible w-full md:w-20 flex-shrink-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-20 md:w-20 md:h-24 bg-neutral-100 flex-shrink-0 border-2 overflow-hidden transition-all ${
                    activeImageIndex === idx ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image Display with Zoom Frame */}
            <div className="relative flex-1 aspect-[3/4] w-full bg-neutral-100 overflow-hidden shadow-subtle group">
              <Image
                src={images[activeImageIndex] || images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Wishlist & Share Float */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded-full backdrop-blur-md shadow-md transition-all ${
                    wishlisted ? 'bg-black text-rose-500' : 'bg-white/80 hover:bg-white text-black'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-white/80 hover:bg-white text-black backdrop-blur-md shadow-md transition-all"
                  aria-label="Share product"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
                {product.gsm && (
                  <span className="bg-black text-white text-xs font-bold uppercase tracking-widest px-2.5 py-1">
                    {product.gsm}
                  </span>
                )}
                {product.badges?.map((badge, i) => (
                  <span
                    key={i}
                    className="bg-white/90 backdrop-blur-xs text-neutral-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Product Information & Purchase Controls */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* Header Info */}
            <div className="border-b border-neutral-200 pb-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.fit}</span>
              </div>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-black mt-1.5 leading-snug">
                {product.name}
              </h1>

              {/* Reviews Star Rating */}
              <div className="flex items-center gap-2 mt-2.5 text-xs text-neutral-600">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
                <span className="font-bold text-black">{product.rating || '4.9'}</span>
                <span>•</span>
                <span className="underline cursor-pointer">{product.reviewCount || 128} Verified Reviews</span>
              </div>

              {/* Price Block */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-black font-sans">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-neutral-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-xs font-extrabold bg-rose-50 text-rose-700 px-2 py-0.5 border border-rose-200">
                      {product.discount || '30% OFF'}
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-neutral-500 mt-1">Inclusive of all taxes. Free shipping on this item.</p>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="py-4 border-b border-neutral-100">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                  <span>Color: <strong className="text-neutral-900">{selectedColor}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        selectedColor === c.name ? 'border-black ring-2 ring-black/20 scale-105' : 'border-neutral-300 hover:border-black'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColor === c.name && (
                        <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector & Size Guide */}
            <div className="py-4 border-b border-neutral-100">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                <span>Select Size</span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="flex items-center gap-1 text-neutral-600 hover:text-black underline lowercase first-letter:uppercase"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Chart
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes?.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 text-xs font-bold uppercase border transition-all ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-neutral-500 mt-2">
                Model is 6&apos;1&quot; wearing size <strong>L</strong>. Oversized streetwear cut.
              </p>
            </div>

            {/* Quantity Selector + Add to Bag & Buy Now CTAs */}
            <div className="py-5 space-y-3 border-b border-neutral-200">
              <div className="flex gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-neutral-300 h-12 w-28 flex-shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-full flex items-center justify-center text-neutral-500 hover:bg-neutral-100"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-full flex items-center justify-center text-neutral-500 hover:bg-neutral-100"
                  >
                    +
                  </button>
                </div>

                {/* Add To Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="w-full h-12 bg-neutral-900 hover:bg-black text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-black transition-colors"
              >
                Buy Now — Instant Checkout
              </button>
            </div>

            {/* Pincode Delivery Estimator */}
            <div className="py-4 border-b border-neutral-200">
              <span className="text-xs font-bold uppercase tracking-wider text-black block mb-2">
                Estimated Delivery & COD Checker
              </span>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit Pincode"
                    className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-300 focus:outline-none focus:border-black font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 border border-black bg-white hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Check
                </button>
              </form>

              {pincodeStatus && (
                <div className={`mt-2 text-xs p-2 flex items-center gap-2 ${
                  pincodeStatus.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800'
                }`}>
                  {pincodeStatus.success ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
                  <span>{pincodeStatus.message}</span>
                </div>
              )}
            </div>

            {/* Accordions (Details, Fabric, Care, Shipping) */}
            <div className="divide-y divide-neutral-200 text-xs">
              
              {/* Product Description */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('details')}
                  className="w-full flex items-center justify-between font-bold uppercase tracking-wider text-black text-left"
                >
                  <span>Product Details & Specifications</span>
                  {accordion.details ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {accordion.details && (
                  <div className="pt-3 text-neutral-600 space-y-2 leading-relaxed">
                    <p>{product.description}</p>
                    {product.specs && (
                      <ul className="list-disc pl-4 space-y-1 pt-1 text-neutral-700">
                        {product.specs.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Fabric & Fit */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('fabric')}
                  className="w-full flex items-center justify-between font-bold uppercase tracking-wider text-black text-left"
                >
                  <span>Fabric & Material Composition</span>
                  {accordion.fabric ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {accordion.fabric && (
                  <div className="pt-3 text-neutral-600 space-y-1.5 leading-relaxed">
                    <p><strong>Fabric:</strong> {product.fabric}</p>
                    <p><strong>Weight:</strong> {product.gsm || '380 GSM'}</p>
                    <p><strong>Silhouette:</strong> {product.fit}</p>
                    <p className="text-[11px] text-neutral-500">
                      Milled specifically to achieve zero clinging and maximum structural fall.
                    </p>
                  </div>
                )}
              </div>

              {/* Care Instructions */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('care')}
                  className="w-full flex items-center justify-between font-bold uppercase tracking-wider text-black text-left"
                >
                  <span>Washing & Garment Care</span>
                  {accordion.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {accordion.care && (
                  <div className="pt-3 text-neutral-600 space-y-1 leading-relaxed">
                    <p>• Machine wash cold (inside-out) on gentle cycle</p>
                    <p>• Lay flat to dry away from direct scorching sunlight</p>
                    <p>• Do not tumble dry heavy cotton fleece</p>
                    <p>• Warm iron inside out if needed</p>
                  </div>
                )}
              </div>

              {/* Shipping & Returns */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between font-bold uppercase tracking-wider text-black text-left"
                >
                  <span>Shipping & Hassle-Free Returns</span>
                  {accordion.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {accordion.shipping && (
                  <div className="pt-3 text-neutral-600 space-y-1.5 leading-relaxed">
                    <p>• <strong>Free Domestic Delivery</strong> on all orders above ₹1,999</p>
                    <p>• Dispatched within 24 hours from our Mumbai central archive</p>
                    <p>• <strong>7-Day Returns & Size Exchanges</strong> with reverse pickup at your doorstep</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* RELATED PRODUCTS / "COMPLETE THE LOOK" */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-neutral-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                  Curated Pairings
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wider text-black mt-1">
                  Complete The Streetwear Look
                </h3>
              </div>
              <Link
                href={`/collections/${product.gender}`}
                className="text-xs font-bold uppercase tracking-wider text-black hover:underline flex items-center gap-1"
              >
                View Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* SIZE GUIDE MODAL */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsSizeGuideOpen(false)}
          />
          <div className="relative bg-white w-full max-w-xl shadow-2xl p-6 border border-neutral-200 animate-slide-up">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
                ZEALOTS® Sizing & Measurements
              </h3>
              <button onClick={() => setIsSizeGuideOpen(false)} className="text-neutral-400 hover:text-black">
                ✕
              </button>
            </div>

            {/* Toggle unit */}
            <div className="flex justify-end gap-2 my-4">
              <button
                onClick={() => setSizeUnit('in')}
                className={`px-3 py-1 text-xs font-bold uppercase border ${
                  sizeUnit === 'in' ? 'bg-black text-white border-black' : 'border-neutral-300 text-neutral-600'
                }`}
              >
                Inches
              </button>
              <button
                onClick={() => setSizeUnit('cm')}
                className={`px-3 py-1 text-xs font-bold uppercase border ${
                  sizeUnit === 'cm' ? 'bg-black text-white border-black' : 'border-neutral-300 text-neutral-600'
                }`}
              >
                CM
              </button>
            </div>

            {/* Size Table */}
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50 text-neutral-700 uppercase font-bold">
                    <th className="py-2.5 px-3">Size</th>
                    <th className="py-2.5 px-3">Chest Width</th>
                    <th className="py-2.5 px-3">Length</th>
                    <th className="py-2.5 px-3">Shoulder Drop</th>
                    <th className="py-2.5 px-3">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-mono text-neutral-800">
                  <tr>
                    <td className="py-2.5 px-3 font-bold font-sans">S</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '46"' : '117 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '28"' : '71 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '23"' : '58 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '24"' : '61 cm'}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold font-sans">M</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '48"' : '122 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '29"' : '74 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '24"' : '61 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '24.5"' : '62 cm'}</td>
                  </tr>
                  <tr className="bg-neutral-50">
                    <td className="py-2.5 px-3 font-bold font-sans">L (Standard)</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '50"' : '127 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '30"' : '76 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '25"' : '63.5 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '25"' : '63.5 cm'}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold font-sans">XL</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '52"' : '132 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '31"' : '79 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '26"' : '66 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '25.5"' : '65 cm'}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold font-sans">XXL</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '54"' : '137 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '32"' : '81 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '27"' : '68.5 cm'}</td>
                    <td className="py-2.5 px-3">{sizeUnit === 'in' ? '26"' : '66 cm'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed">
              * Note: Our garments are intentionally designed with an architectural oversized silhouette. If you prefer a closer regular fit, we recommend ordering one size down.
            </p>
          </div>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM BAR FOR FAST PURCHASE */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-neutral-200 p-3 flex lg:hidden items-center justify-between gap-3 z-30 shadow-lg">
        <div>
          <span className="text-[10px] text-neutral-500 font-medium uppercase block">Size: {selectedSize}</span>
          <span className="text-sm font-extrabold text-black font-sans">{formatPrice(product.price)}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex-1 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5"
        >
          <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
        </button>
      </div>

    </div>
  );
}
