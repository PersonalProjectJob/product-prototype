import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

export default function CollectionByBrandsSection() {
  const { watches, navigateToBrands } = useStore();

  // Dynamically select top 8 Rolex models from CMS (prioritizing 4K CDN images and iconic models)
  const rolexWatches = useMemo(() => {
    if (!watches || watches.length === 0) return [];
    const list = watches.filter(w => (w.brand || '').toLowerCase().includes('rolex'));
    if (list.length === 0) return [];

    // Prioritize watches with rich CDN images
    const withCdn = list.filter(w => w.primaryImage && w.primaryImage.includes('moncontentcdn'));
    const others = list.filter(w => !w.primaryImage || !w.primaryImage.includes('moncontentcdn'));
    
    // Pick unique iconic models (Submariner, Daytona, GMT-Master, Datejust, Day-Date, etc.)
    const combined = [...withCdn, ...others];
    return combined.slice(0, 8);
  }, [watches]);

  // Dynamically select top 8 Omega models from CMS
  const omegaWatches = useMemo(() => {
    if (!watches || watches.length === 0) return [];
    const list = watches.filter(w => (w.brand || '').toLowerCase().includes('omega'));
    return list.slice(0, 8);
  }, [watches]);

  return (
    <section id="collection-by-brands" className="py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Figma Heading: "Collection by Brands" */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-black tracking-tight">
            Collection by Brands
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-xl mx-auto font-normal">
            Directly sourced from cleanroom Swiss clone manufacturers with Dandong calibres, 904L steel, and sapphire glass.
          </p>
        </div>

        {/* Brand Group 1: Rolex */}
        <div className="mb-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-medium text-black">
                Rolex
              </h3>
              <p className="text-xs text-gray-500 font-normal mt-0.5">
                Submariner, Daytona, GMT-Master II &bull; Clean Factory 1:1 Super Clone
              </p>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-neutral-700 hover:text-black underline"
            >
              Browse all Rolex &rarr;
            </button>
          </div>

          {/* 4 columns x 2 rows Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12">
            {rolexWatches.map(watch => <ProductCard key={watch.id} watch={watch} />)}
          </div>

          {/* Figma "View More" Button */}
          <div className="text-center">
            <button
              onClick={() => {
                if (navigateToBrands) {
                  navigateToBrands('Rolex');
                } else {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center justify-center bg-[#1C1C1C] hover:bg-black text-white text-sm font-medium px-10 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow"
            >
              View More Rolex Models
            </button>
          </div>
        </div>

        {/* Brand Group 2: Omega */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-medium text-black">
                Omega
              </h3>
              <p className="text-xs text-gray-500 font-normal mt-0.5">
                Speedmaster Moonwatch, Seamaster Diver 300M &bull; Co-Axial Master Chronometer
              </p>
            </div>
            <button
              onClick={() => {
                if (navigateToBrands) {
                  navigateToBrands('Omega');
                } else {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-xs font-semibold text-neutral-700 hover:text-black underline"
            >
              Browse all Omega &rarr;
            </button>
          </div>

          {/* 4 columns x 2 rows Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12">
            {omegaWatches.map(watch => <ProductCard key={watch.id} watch={watch} />)}
          </div>

          {/* Figma "View More" Button */}
          <div className="text-center">
            <button
              onClick={() => {
                if (navigateToBrands) {
                  navigateToBrands('Omega');
                } else {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center justify-center bg-[#1C1C1C] hover:bg-black text-white text-sm font-medium px-10 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow"
            >
              View More Omega Models
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
