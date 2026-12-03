'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '../../context/StoreContext';
import { MEN_CATEGORIES, WOMEN_CATEGORIES } from '../../data/categories';
import { 
  Package, 
  ShoppingBag, 
  Plus, 
  Trash2, 
  Edit, 
  RotateCcw, 
  Check, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Layers,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { formatPrice } from '../../lib/utils';

export default function AdminDashboardPage() {
  const { 
    products, 
    orders, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    resetProductsToDefault,
    showToast 
  } = useStore();

  const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'analytics'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // New product form state
  const [productForm, setProductForm] = useState({
    name: '',
    gender: 'men',
    category: 'Oversized Hoodies',
    categorySlug: 'oversized-hoodies',
    price: 2999,
    originalPrice: 4299,
    gsm: '450 GSM',
    fit: 'Oversized Street Fit',
    fabric: '100% Combed Heavy French Terry Cotton',
    colorName: 'Washed Charcoal',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
    description: 'Engineered heavy streetwear piece with structured drop shoulders.',
    inStock: true
  });

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      showToast('Please provide product name and price', 'error');
      return;
    }

    const newProd = {
      ...productForm,
      price: Number(productForm.price),
      originalPrice: Number(productForm.originalPrice),
      images: [productForm.image],
      colors: [{ name: productForm.colorName, hex: '#222222' }],
      rating: 4.9,
      reviewCount: 1,
      badges: ['NEW DROP']
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, newProd);
      setEditingProduct(null);
    } else {
      addProduct(newProd);
    }

    setIsAddModalOpen(false);
    setProductForm({
      name: '',
      gender: 'men',
      category: 'Oversized Hoodies',
      categorySlug: 'oversized-hoodies',
      price: 2999,
      originalPrice: 4299,
      gsm: '450 GSM',
      fit: 'Oversized Street Fit',
      fabric: '100% Combed Heavy French Terry Cotton',
      colorName: 'Washed Charcoal',
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
      description: 'Engineered heavy streetwear piece with structured drop shoulders.',
      inStock: true
    });
  };

  const handleEditClick = (p) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name,
      gender: p.gender,
      category: p.category,
      categorySlug: p.categorySlug,
      price: p.price,
      originalPrice: p.originalPrice || p.price,
      gsm: p.gsm || '380 GSM',
      fit: p.fit || 'Oversized Fit',
      fabric: p.fabric || '100% Cotton',
      colorName: p.colorName || 'Black',
      sizes: p.sizes || ['S', 'M', 'L', 'XL'],
      image: p.images?.[0] || '',
      description: p.description || '',
      inStock: p.inStock
    });
    setIsAddModalOpen(true);
  };

  const totalRevenue = orders.reduce((acc, o) => acc + (o.total || 0), 0);

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* Top Admin Header */}
      <div className="bg-black text-white py-6 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Link href="/" className="text-neutral-400 hover:text-white flex items-center gap-1 text-xs uppercase font-semibold">
                <ArrowLeft className="w-3.5 h-3.5" /> Store Front
              </Link>
              <span className="text-neutral-600">•</span>
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
                Admin Console
              </span>
            </div>
            <h1 className="text-2xl font-black uppercase tracking-wider text-white mt-1">
              ZEALOTS® Store Management
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetProductsToDefault}
              className="px-3.5 py-2 border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restore Defaults
            </button>
            <button
              onClick={() => {
                setEditingProduct(null);
                setIsAddModalOpen(true);
              }}
              className="px-4 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* KPI Cards Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 border border-neutral-200 shadow-subtle">
            <div className="flex items-center justify-between text-neutral-500 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider">Total Products</span>
              <Package className="w-4 h-4" />
            </div>
            <span className="text-2xl font-black text-black font-mono">{products.length}</span>
            <p className="text-[11px] text-neutral-400 mt-1">Men & Women Streetwear</p>
          </div>

          <div className="bg-white p-5 border border-neutral-200 shadow-subtle">
            <div className="flex items-center justify-between text-neutral-500 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
              <ShoppingBag className="w-4 h-4" />
            </div>
            <span className="text-2xl font-black text-black font-mono">{orders.length}</span>
            <p className="text-[11px] text-emerald-600 mt-1 font-semibold">Live checkout active</p>
          </div>

          <div className="bg-white p-5 border border-neutral-200 shadow-subtle">
            <div className="flex items-center justify-between text-neutral-500 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider">Total Revenue</span>
              <DollarSign className="w-4 h-4" />
            </div>
            <span className="text-2xl font-black text-black font-mono">{formatPrice(totalRevenue)}</span>
            <p className="text-[11px] text-neutral-400 mt-1">From recorded checkouts</p>
          </div>

          <div className="bg-white p-5 border border-neutral-200 shadow-subtle">
            <div className="flex items-center justify-between text-neutral-500 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider">Categories</span>
              <Layers className="w-4 h-4" />
            </div>
            <span className="text-2xl font-black text-black font-mono">20+</span>
            <p className="text-[11px] text-neutral-400 mt-1">Hoodies, Tees, Denims, Shirts</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-neutral-200 mb-6 bg-white px-4">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'products'
                ? 'border-black text-black'
                : 'border-transparent text-neutral-500 hover:text-black'
            }`}
          >
            Product Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-black text-black'
                : 'border-transparent text-neutral-500 hover:text-black'
            }`}
          >
            Orders Log ({orders.length})
          </button>
        </div>

        {/* TAB 1: PRODUCT CATALOG TABLE */}
        {activeTab === 'products' && (
          <div className="bg-white border border-neutral-200 shadow-subtle overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 uppercase font-bold tracking-wider">
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Gender</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">GSM / Fabric</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <div className="relative w-12 h-14 bg-neutral-100 flex-shrink-0">
                          <Image
                            src={p.images?.[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=150&q=80'}
                            alt={p.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <Link href={`/product/${p.slug}`} className="font-bold text-black hover:underline truncate block">
                            {p.name}
                          </Link>
                          <span className="text-[11px] text-neutral-400 font-mono">ID: {p.id}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 uppercase font-semibold text-neutral-600">
                        {p.gender}
                      </td>
                      <td className="py-3 px-4 font-medium text-neutral-700">
                        {p.category}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-black font-mono">{p.gsm || 'Standard'}</span>
                        <span className="text-[10px] text-neutral-400 block truncate max-w-[140px]">{p.fabric}</span>
                      </td>
                      <td className="py-3 px-4 font-bold text-black font-mono">
                        {formatPrice(p.price)}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => updateProduct(p.id, { inStock: !p.inStock })}
                          className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                            p.inStock ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {p.inStock ? 'In Stock' : 'Out of Stock'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1.5 text-neutral-500 hover:text-black"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 text-neutral-400 hover:text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS LOG */}
        {activeTab === 'orders' && (
          <div className="bg-white border border-neutral-200 shadow-subtle p-6">
            {orders.length === 0 ? (
              <div className="py-16 text-center">
                <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-black">No Orders Placed Yet</h4>
                <p className="text-xs text-neutral-500 mt-1">
                  Place a mock order through the store checkout to view it live here!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((o) => (
                  <div key={o.orderNumber} className="p-4 border border-neutral-200 bg-neutral-50 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-200 pb-2 text-xs">
                      <div>
                        <span className="font-bold text-black font-mono text-sm">{o.orderNumber}</span>
                        <span className="text-neutral-500 ml-2">Customer: {o.customer?.firstName} {o.customer?.lastName}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 sm:mt-0">
                        <span className="text-emerald-700 font-bold uppercase bg-emerald-100 px-2 py-0.5 text-[10px]">
                          {o.status}
                        </span>
                        <span className="font-bold text-black font-sans">{formatPrice(o.total)}</span>
                      </div>
                    </div>

                    <div className="text-xs text-neutral-600">
                      <p><strong>Shipping To:</strong> {o.customer?.address}, {o.customer?.city}, {o.customer?.state} - {o.customer?.pincode}</p>
                      <p><strong>Contact:</strong> {o.customer?.email} | {o.customer?.phone}</p>
                      <p><strong>Payment Method:</strong> {o.paymentMethod?.toUpperCase()}</p>
                    </div>

                    <div className="text-xs text-neutral-500 pt-1">
                      <strong>Items ({o.items?.length}):</strong>
                      <ul className="list-disc pl-4 mt-1 space-y-0.5">
                        {o.items?.map((it, i) => (
                          <li key={i}>
                            {it.product.name} ({it.size}, {it.color}) x {it.quantity} — {formatPrice(it.price * it.quantity)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* CREATE / EDIT PRODUCT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsAddModalOpen(false)} />
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 border border-neutral-200 shadow-2xl">
            <h3 className="text-base font-extrabold uppercase tracking-wider text-black pb-3 border-b border-neutral-200">
              {editingProduct ? 'Edit Streetwear Product' : 'Add New Streetwear Product'}
            </h3>

            <form onSubmit={handleCreateProduct} className="py-4 space-y-4 text-xs">
              <div>
                <label className="font-bold text-neutral-700 block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. ZEALOTS® Heavy Boxy Oversized Hoodie"
                  className="w-full px-3 py-2 border border-neutral-300 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Target Collection</label>
                  <select
                    value={productForm.gender}
                    onChange={(e) => setProductForm({ ...productForm, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  >
                    <option value="men">Men&apos;s Collection</option>
                    <option value="women">Women&apos;s Collection</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Category</label>
                  <select
                    value={productForm.categorySlug}
                    onChange={(e) => {
                      const slug = e.target.value;
                      const catList = productForm.gender === 'women' ? WOMEN_CATEGORIES : MEN_CATEGORIES;
                      const matched = catList.find((c) => c.slug === slug);
                      setProductForm({
                        ...productForm,
                        categorySlug: slug,
                        category: matched ? matched.name : slug
                      });
                    }}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  >
                    {(productForm.gender === 'women' ? WOMEN_CATEGORIES : MEN_CATEGORIES)
                      .filter((c) => c.id !== 'all')
                      .map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Fabric Weight (GSM)</label>
                  <input
                    type="text"
                    value={productForm.gsm}
                    onChange={(e) => setProductForm({ ...productForm, gsm: e.target.value })}
                    placeholder="450 GSM"
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Fabric Composition</label>
                  <input
                    type="text"
                    value={productForm.fabric}
                    onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Fit Silhouette</label>
                  <input
                    type="text"
                    value={productForm.fit}
                    onChange={(e) => setProductForm({ ...productForm, fit: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-neutral-700 block mb-1">Product Image URL</label>
                <input
                  type="text"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-neutral-300 font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-700 block mb-1">Product Description</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300"
                />
              </div>

              <div className="pt-3 border-t border-neutral-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-black text-white font-bold uppercase tracking-wider hover:bg-neutral-800"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
