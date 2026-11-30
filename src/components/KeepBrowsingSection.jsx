import React from 'react';

import { ArrowRight } from 'lucide-react';

import { useStore } from '../context/StoreContext';

export default function KeepBrowsingSection() {
  const { navigateToBrands } = useStore();
  const inventoryUrl = window.location.protocol === 'file:' ? '#/brands' : '/brands';

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    navigateToBrands('All');
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <a
          href={inventoryUrl}
          aria-label="View Full Inventory"
          onClick={handleClick}
          className="group block overflow-hidden rounded-[28px] bg-[#EDEAE4] pb-6 sm:pb-10"
        >
          <div className="px-6 pt-6 pb-6 sm:px-10 sm:pt-10 sm:pb-8">
            <span className="text-xs font-bold tracking-widest text-neutral-600 uppercase block mb-2">
              KEEP BROWSING
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-normal text-black tracking-tight">
                Shop thousands more watches on Ben Thanh Watch
              </h3>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-black group-hover:translate-x-1 transition-transform">
                <span>View Full Inventory</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {/* Frame only the watch row of the original Figma export. */}
            <div className="relative aspect-[1232/180] min-w-[700px] overflow-hidden">
              <img
                src="/figma-assets/keep-browsing.png"
                alt=""
                className="absolute top-0 h-auto w-full -translate-y-1/2"
              />
            </div>
          </div>
        </a>

      </div>
    </section>
  );
}
