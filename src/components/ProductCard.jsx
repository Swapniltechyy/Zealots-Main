'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '../context/StoreContext';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { formatPrice } from '../lib/utils';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'L');
  const [isAdding, setIsAdding] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images?.[0] || "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80";
  const hoverImage = product.images?.[1] || primaryImage;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, selectedSize, product.colorName, 1);
    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div 
      className="group relative flex flex-col bg-white product-card-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
        <Link href={`/product/${product.slug}`} className="block w-full h-full relative">
          {/* Primary Image */}
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover object-center transition-all duration-700 ${
              isHovered && hoverImage !== primaryImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />

          {/* Secondary Hover Image */}
          {hoverImage !== primaryImage && (
            <Image
              src={hoverImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover object-center transition-all duration-700 absolute inset-0 ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.gsm && (
            <span className="bg-black text-white text-[10px] font-bold tracking-widest uppercase px-2 py-0.5">
              {product.gsm}
            </span>
          )}
          {product.badges?.map((badge, idx) => (
            <span
              key={idx}
              className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 ${
                badge.includes('SALE') || badge.includes('OFF') || badge.includes('LIMITED')
                  ? 'bg-rose-600 text-white'
                  : 'bg-white/90 text-neutral-900 backdrop-blur-xs'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full transition-all duration-200 ${
            wishlisted
              ? 'bg-black text-rose-500'
              : 'bg-white/80 hover:bg-white text-black backdrop-blur-xs opacity-90 group-hover:opacity-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Hover Quick Size Selector & Quick Add Button */}
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex flex-col gap-2 z-20">
          {/* Quick Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-center justify-center gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`text-[10px] font-bold w-6 h-6 rounded flex items-center justify-center transition-colors ${
                    selectedSize === size
                      ? 'bg-white text-black'
                      : 'bg-black/60 text-white hover:bg-black/80'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            disabled={isAdding}
            className="w-full py-2 bg-white text-black hover:bg-neutral-100 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            {isAdding ? (
              <>
                <Check className="w-3.5 h-3.5" /> ADDED
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> QUICK ADD ({selectedSize})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="pt-3 pb-2 flex flex-col flex-1">
        {/* Category & Color Swatches */}
        <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-1">
          <span className="uppercase tracking-wider font-medium">{product.category}</span>
          
          {product.colors && product.colors.length > 1 && (
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  className="w-2.5 h-2.5 rounded-full border border-neutral-300"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[9px] text-neutral-400 font-mono">+{product.colors.length - 4}</span>
              )}
            </div>
          )}
        </div>

        {/* Product Name */}
        <Link href={`/product/${product.slug}`} className="group-hover:text-neutral-600 transition-colors">
          <h3 className="text-[13px] sm:text-sm font-semibold text-black line-clamp-1 leading-snug tracking-tight">
            {product.name}
          </h3>
        </Link>

        {/* Price & Discount */}
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-bold text-black font-sans">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-[11px] font-bold text-rose-600">
                {product.discount || `${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
