import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function DarkFeaturedSection() {
  const { watches } = useStore();
  const [activeTab, setActiveTab] = useState('Best');

  const tabs = ['Best', 'Best Price', 'Newest'];

  // Dynamically filter watches from CMS based on active tab
  const displayedWatches = useMemo(() => {
    if (!watches || watches.length === 0) return [];

    if (activeTab === 'Best') {
      // Top luxury showpieces: best sellers or high-rating models across Rolex, Omega, Patek, AP, Cartier
      const bestSellers = watches.filter(w => 
        w.badge === 'BEST SELLER' || 
        (w.variant2Price && w.variant2Price >= 1100) ||
        ['Patek Philippe', 'Audemars Piguet', 'Rolex', 'Omega', 'Cartier'].includes(w.brand)
      );
      return (bestSellers.length >= 8 ? bestSellers : watches).slice(0, 8);
    }

    if (activeTab === 'Best Price') {
      // Best value / accessible price models (e.g., Swiss Movement starting $600-$750)
      const sortedByPrice = [...watches].sort((a, b) => {
        const pA = a.variant1Price || a.priceUSD || 700;
        const pB = b.variant1Price || b.priceUSD || 700;
        return pA - pB;
      });
      return sortedByPrice.slice(0, 8);
    }

    if (activeTab === 'Newest') {
      // Fresh new releases from Clean / VS Factory
      return [...watches].slice(15, 23);
    }

    return watches.slice(0, 8);
  }, [watches, activeTab]);

  return (
    <section className="py-20 sm:py-24 bg-[#0C0C0C] text-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Figma Top Navigation Bar */}
        <div className="flex items-center justify-between pb-8 mb-10 border-b border-white/10">
          {/* Left Tabs */}
          <div className="flex items-center space-x-8 sm:space-x-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm sm:text-base font-normal tracking-wide relative pb-2 transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-white font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Right Link */}
          <button
            onClick={() => {
              const el = document.getElementById('catalog-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs sm:text-sm font-normal text-neutral-300 hover:text-white flex items-center gap-1 group transition-colors"
          >
            <span>Show More</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 cols x 2 rows Grid on Dark Background */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {displayedWatches.map((watch) => (
            <ProductCard key={watch.id} watch={watch} tone="dark" />
          ))}
        </div>

      </div>
    </section>
  );
}
