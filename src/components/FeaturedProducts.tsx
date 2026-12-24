'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Star, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { Product } from '@/lib/types';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'all', name: 'All Featured' },
    { id: 'business-laptops', name: 'Corporate Business Laptops' },
    { id: 'refurbished-laptops', name: 'Certified Refurbished (Grade A++)' },
    { id: 'workstations', name: 'Workstations & Custom Desktops' },
    { id: 'gaming-laptops', name: 'High-Performance Gaming' }
  ];

  return (
    <section className="py-16 bg-white border-b border-[#ead8cf]" id="store">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-[#b94a2f] uppercase tracking-widest bg-[#fdf0eb] px-3 py-1 rounded-full border border-[#f0cfc3]">
              Hardware Sales &amp; Store
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-3 tracking-tight">
              Enterprise Laptops &amp; Certified Systems
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-xl">
              100% genuine factory sealed business notebooks and 40-point certified refurbished laptops with official warranty.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#b94a2f] hover:text-[#9e3b23] bg-[#fdf6f2] hover:bg-[#fdf0eb] px-4 py-2.5 rounded-xl border border-[#ead8cf] hover:border-[#f0cfc3] transition"
          >
            View Complete Catalog ({products.length} Models) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          <Filter className="w-4 h-4 text-stone-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap transition ${
                activeCategory === cat.id
                  ? 'bg-[#b94a2f] text-white shadow-sm shadow-[#b94a2f]/25'
                  : 'bg-[#fdf6f2] text-stone-700 hover:bg-[#f7ebe4] border border-[#ead8cf]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => {
            const isRefurbished = p.category === 'refurbished-laptops';
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-[#ead8cf] overflow-hidden hover:border-[#b94a2f] hover:shadow-xl hover:shadow-[#b94a2f]/10 transition duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Condition Badge */}
                  <div className="relative h-48 bg-stone-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-xs ${
                        isRefurbished
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#b94a2f] text-white'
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

                  {/* Body Content */}
                  <div className="p-5">
                    <span className="text-[11px] font-bold text-[#b94a2f] uppercase tracking-wider block">
                      {p.brand}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 mt-1 line-clamp-2 group-hover:text-[#b94a2f] transition">
                      {p.name}
                    </h3>

                    {/* Specs Pills */}
                    <div className="mt-3 space-y-1.5 text-xs text-stone-600 bg-[#fdf6f2] p-2.5 rounded-xl border border-[#ead8cf]">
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

                    {/* Warranty Tag */}
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span className="line-clamp-1">{p.warranty}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Footer Actions */}
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-stone-100 flex items-baseline justify-between">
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
                        {p.inStock ? '✓ Ready in Stock' : 'Pre-Order'}
                      </span>
                    </div>

                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#b94a2f] hover:bg-[#9e3b23] px-3.5 py-2 rounded-lg shadow-sm transition"
                    >
                      Details <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
