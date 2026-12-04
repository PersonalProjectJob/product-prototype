import React from 'react';
import { useStore } from '../context/StoreContext';

// Row order matches the existing five-by-three logo image.
const TOP_BRANDS = [
  'Rolex', 'Patek Philippe', 'Omega', 'Audemars Piguet', 'Breitling',
  'Chanel', 'Hublot', 'Tissot', 'Casio', 'Cartier',
  'Tudor', 'IWC', 'TAG Heuer', 'Jacob & Co', 'Rado'
];

export default function TopBrandsSection() {
  const { setSelectedBrand, navigateToBrands } = useStore();

  const handleBrandClick = (brandName) => {
    if (navigateToBrands) {
      navigateToBrands(brandName);
    } else {
      setSelectedBrand(brandName);
    }
  };

  return (
    <section aria-labelledby="top-brands-heading" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Single Heading: Centered "Top Brands" (Figma Node 2024:773) */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 id="top-brands-heading" className="text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Top Brands
          </h2>
        </div>

        <div className="relative isolate mx-auto w-full max-w-[1140px]">
          <ul className="absolute inset-0 grid grid-cols-5 grid-rows-3">
            {TOP_BRANDS.map((brand) => (
              <li key={brand}>
                <button
                  type="button"
                  aria-label={brand}
                  onClick={() => handleBrandClick(brand)}
                  className="block h-full w-full rounded-xl transition-colors hover:bg-[#008A38]/5 focus-visible:bg-[#008A38]/15 focus-visible:[outline:none] motion-reduce:transition-none forced-colors:focus-visible:[forced-color-adjust:none] forced-colors:focus-visible:bg-[Highlight]"
                />
              </li>
            ))}
          </ul>
          <img
            src="/figma-assets/brand-grid-logos.png"
            alt=""
            width="1240"
            height="758"
            className="pointer-events-none relative h-auto w-full"
          />
        </div>

      </div>
    </section>
  );
}
