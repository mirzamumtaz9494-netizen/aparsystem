import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Truck, 
  ArrowLeft, 
  MessageCircle, 
  FileText, 
  Star, 
  Cpu, 
  HardDrive, 
  Monitor, 
  Layers,
  Award
} from 'lucide-react';
import { db } from '@/lib/db';

export function generateStaticParams() {
  const products = db.getProducts();
  return products.map((product) => ({
    id: product.slug,
  }));
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const product = db.getProductBySlug(id);

  if (!product) {
    notFound();
  }

  const isRefurbished = product.category === 'refurbished-laptops';

  return (
    <div className="py-12 bg-[#fffbeb] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-amber-800 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Hardware Catalog
        </Link>

        {/* Main Product Showcase Box */}
        <div className="bg-white rounded-3xl border border-amber-200 shadow-xl overflow-hidden p-6 sm:p-10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Product Image & Badges (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-stone-100 aspect-4/3 border border-amber-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md shadow-md ${
                    isRefurbished ? 'bg-emerald-600 text-white' : 'bg-amber-400 text-stone-950'
                  }`}>
                    {product.condition}
                  </span>
                </div>
              </div>

              {/* Warranty Assurance Box */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wide">
                    {product.warranty}
                  </h4>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Includes official hardware replacement protection, original adapter, and lifetime software tune-up support at Apar Service Centers.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Info, Price, Specs & Inquiries (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-2.5 py-1 rounded-md border border-amber-300">
                  {product.brand} Official
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-stone-900 mt-2 tracking-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-stone-800">{product.rating} / 5.0</span>
                  <span className="text-xs text-stone-400">({product.reviewCount} customer reviews)</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    ✓ Verified Ready for Dispatch
                  </span>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="p-5 rounded-2xl bg-[#fffbeb] border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-stone-500 font-semibold uppercase tracking-wider block">Special Offer Price</span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-3xl font-black text-stone-900">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base text-stone-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="text-xs text-emerald-600 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
                      GST Invoice Included
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-stone-600 flex items-center gap-1 font-medium">
                    <Truck className="w-4 h-4 text-amber-700" /> Same-day local delivery available
                  </span>
                </div>
              </div>

              {/* Key Features List */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">
                  Core Engineering Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/918686755610?text=Hello%20Apar%20Systems,%20I%20am%20interested%20in%20purchasing%20the%20${encodeURIComponent(product.name)}%20(Price:%20INR%20${product.price})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 rounded-xl text-center font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order / Inquire via WhatsApp
                </a>
                <Link
                  href={`/amc?inquiry=Product:${encodeURIComponent(product.name)}`}
                  className="py-3.5 px-6 rounded-xl text-center font-extrabold text-sm bg-stone-950 hover:bg-stone-800 text-amber-400 transition flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Request Corporate Bulk Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Technical Specs Table */}
        <div className="bg-white rounded-3xl border border-amber-200 shadow-md p-6 sm:p-10 mb-10">
          <h2 className="text-xl font-black text-stone-900 tracking-tight mb-6 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-700" />
            Full Technical Specifications
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody className="divide-y divide-amber-100">
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500 w-1/3">Processor / CPU</td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.processor}</td>
                </tr>
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500">System Memory (RAM)</td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.ram}</td>
                </tr>
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500">Solid State Storage</td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.storage}</td>
                </tr>
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500">Graphics Controller</td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.graphics}</td>
                </tr>
                {product.specs.display && (
                  <tr className="hover:bg-[#fffbeb]">
                    <td className="py-3 px-4 font-bold text-stone-500">Display Panel</td>
                    <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.display}</td>
                  </tr>
                )}
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500">Operating System</td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.os}</td>
                </tr>
                {product.specs.weight && (
                  <tr className="hover:bg-[#fffbeb]">
                    <td className="py-3 px-4 font-bold text-stone-500">Chassis Weight</td>
                    <td className="py-3 px-4 font-semibold text-stone-900">{product.specs.weight}</td>
                  </tr>
                )}
                <tr className="hover:bg-[#fffbeb]">
                  <td className="py-3 px-4 font-bold text-stone-500">Warranty Coverage</td>
                  <td className="py-3 px-4 font-semibold text-emerald-700">{product.warranty}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
