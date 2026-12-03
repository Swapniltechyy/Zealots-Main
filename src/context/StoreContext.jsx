'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const FREE_SHIPPING_THRESHOLD = 1999;
const STANDARD_SHIPPING_FEE = 150;

export const AVAILABLE_COUPONS = {
  ZEALOTS10: { code: 'ZEALOTS10', discountPercent: 10, description: '10% OFF on all orders' },
  STREETWEAR: { code: 'STREETWEAR', flatDiscount: 500, description: '₹500 OFF on orders above ₹2999', minSpend: 2999 },
  FIRSTDROP: { code: 'FIRSTDROP', discountPercent: 15, description: '15% OFF for new drop access' }
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [toast, setToast] = useState(null);
  const [orders, setOrders] = useState([]);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('zealots_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }

      const savedCart = localStorage.getItem('zealots_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      const savedWishlist = localStorage.getItem('zealots_wishlist');
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }

      const savedOrders = localStorage.getItem('zealots_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (e) {
      console.error('Failed to load storage data', e);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('zealots_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('zealots_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('zealots_products', JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('zealots_orders', JSON.stringify(orders));
    } catch (e) {}
  }, [orders]);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Cart Functions
  const addToCart = (product, size = 'L', color = null, quantity = 1) => {
    const selectedColor = color || product.colorName || (product.colors && product.colors[0]?.name) || 'Default';
    const cartItemId = `${product.id}-${size}-${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            productId: product.id,
            product,
            size,
            color: selectedColor,
            quantity,
            price: product.price
          }
        ];
      }
    });

    showToast(`Added ${product.name.slice(0, 30)}... (${size}) to Bag`, 'success');
    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from Bag', 'info');
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist Functions
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      showToast('Removed from Wishlist', 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast('Added to Wishlist', 'success');
    }
  };

  const isWishlisted = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Coupon Logic
  const applyCoupon = (codeStr) => {
    setCouponError('');
    if (!codeStr || !codeStr.trim()) {
      setCouponError('Please enter a coupon code.');
      return false;
    }
    const cleanCode = codeStr.trim().toUpperCase();
    const coupon = AVAILABLE_COUPONS[cleanCode];

    if (!coupon) {
      setCouponError('Invalid coupon code. Try ZEALOTS10, STREETWEAR, or FIRSTDROP');
      showToast('Invalid coupon code', 'error');
      return false;
    }

    if (coupon.minSpend && cartSubtotal < coupon.minSpend) {
      setCouponError(`This code requires minimum purchase of ₹${coupon.minSpend}`);
      showToast(`Minimum order ₹${coupon.minSpend} required`, 'error');
      return false;
    }

    setAppliedCoupon(coupon);
    setCouponError('');
    showToast(`Coupon applied! ${coupon.description}`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
    showToast('Coupon removed', 'info');
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  let cartDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      cartDiscount = Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100);
    } else if (appliedCoupon.flatDiscount) {
      cartDiscount = Math.min(appliedCoupon.flatDiscount, cartSubtotal);
    }
  }

  const qualifiesForFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCharge = cart.length === 0 || qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + shippingCharge);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  // Orders
  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      orderNumber: `ZLT-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed'
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Product Catalog Management (Admin)
  const addProduct = (newProduct) => {
    const id = `custom-${Date.now()}`;
    const slug = newProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const product = { ...newProduct, id, slug };
    setProducts((prev) => [product, ...prev]);
    showToast('Product added successfully', 'success');
    return product;
  };

  const updateProduct = (id, updatedFields) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    showToast('Product updated successfully', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted', 'info');
  };

  const resetProductsToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.removeItem('zealots_products');
    showToast('Catalog restored to defaults', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        quickViewProduct,
        setQuickViewProduct,
        appliedCoupon,
        couponError,
        toast,
        orders,
        cartSubtotal,
        cartDiscount,
        qualifiesForFreeShipping,
        shippingCharge,
        cartTotal,
        cartCount,
        amountToFreeShipping,
        FREE_SHIPPING_THRESHOLD,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        removeCoupon,
        addOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProductsToDefault,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
