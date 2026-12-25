'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  Laptop, 
  Search, 
  Filter, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Check, 
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { Product } from '@/lib/types';

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.specs.processor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesBrand = selectedBrand === 'all' || p.brand.toLowerCase() === selectedBrand.toLowerCase();

    return matchesSearch && matchesCat && matchesBrand;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'business-laptops', name: 'Corporate Business Laptops' },
    { id: 'refurbished-laptops', name: 'Certified Refurbished (Grade A++)' },
    { id: 'workstations', name: 'Workstations & Custom Towers' },
    { id: 'gaming-laptops', name: 'Gaming Rigs & Laptops' }
  ];

  const brands = ['all', 'Dell', 'Lenovo', 'HP', 'Apple', 'ASUS', 'Apar System Custom'];

  return (
    <div className="py-10 bg-[#fffbeb] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-4">
          <Link href="/" className="hover:text-amber-800">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-stone-800 font-semibold">Hardware Store &amp; Laptops</span>
        </div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Enterprise Catalog
            </span>
            <h1 className="text-3xl font-black text-stone-900 mt-2 tracking-tight">
              Laptops, Desktops &amp; Workstations
            </h1>
            <p className="text-sm text-stone-600 mt-1">
              Showing {filtered.length} systems available for immediate dispatch or corporate quotation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/pc-builder"
              className="text-xs font-extrabold text-stone-950 bg-amber-400 hover:bg-amber-500 px-4 py-2.5 rounded-xl shadow-sm transition"
            >
              Configure Custom Rig
            </Link>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-amber-200 p-4 mb-8 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by model, Intel/AMD CPU, GPU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#fffbeb] border border-amber-200 rounded-xl text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full py-2.5 px-3 bg-[#fffbeb] border border-amber-200 rounded-xl text-xs font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">Filter by Brand: All</option>
                {brands.filter(b => b !== 'all').map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-2.5 px-3 bg-[#fffbeb] border border-amber-200 rounded-xl text-xs font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-amber-100 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-lg whitespace-nowrap transition ${
                  selectedCategory === c.id
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-[#fffbeb] text-stone-600 hover:bg-amber-100 border border-amber-200'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="py-20 text-center text-stone-500">Loading catalog...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-amber-200 p-8">
            <Laptop className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800">No matching systems found</h3>
            <p className="text-xs text-stone-500 mt-1">Try resetting your filters or search terms.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedBrand('all'); }}
              className="mt-4 px-4 py-2 bg-amber-400 text-stone-950 text-xs font-bold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p) => {
              const isRefurbished = p.category === 'refurbished-laptops';
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-amber-200 overflow-hidden hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/15 transition duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image */}
                    <div className="relative h-48 bg-stone-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-2.5 left-2.5">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs ${
                          isRefurbished
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-400 text-stone-950'
                        }`}>
                          {p.condition}
                        </span>
                      </div>

                      <div className="absolute top-2.5 right-2.5">
                        <span className="text-[10px] font-bold bg-white/90 backdrop-blur-xs text-stone-800 px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          {p.rating}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <span className="text-[11px] font-bold text-red-700 uppercase tracking-wider block">
                        {p.brand}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900 mt-1 line-clamp-2 group-hover:text-amber-800 transition">
                        {p.name}
                      </h3>

                      <div className="mt-3 space-y-1 text-xs text-stone-600 bg-[#fffbeb] p-2.5 rounded-xl border border-amber-200">
                        <p className="line-clamp-1 font-medium text-stone-800">
                          ⚡ {p.specs.processor}
                        </p>
                        <p className="font-medium text-stone-700">
                          💾 {p.specs.ram} • {p.specs.storage}
                        </p>
                        {p.specs.display && (
                          <p className="line-clamp-1 text-stone-600">
                            🖥️ {p.specs.display}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span className="line-clamp-1">{p.warranty}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-amber-100 flex items-baseline justify-between">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-stone-900">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          {p.originalPrice && (
                            <span className="text-xs text-stone-400 line-through">
                              ₹{p.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-emerald-600 font-bold">
                          {p.inStock ? '✓ In Stock' : 'Call for Stock'}
                        </span>
                      </div>

                      <Link
                        href={`/products/${p.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-stone-950 bg-amber-400 hover:bg-amber-500 px-3.5 py-2 rounded-lg shadow-sm transition"
                      >
                        Details <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
