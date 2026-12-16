import React from 'react';

const CURATED_BRAND_CARDS = [
  { slug: 'rolex', name: 'Rolex', logo: '/figma-assets/brands/rolex.png' },
  { slug: 'patek-philippe', name: 'Patek Philippe', logo: '/figma-assets/brands/patek-philippe.png' },
  { slug: 'omega', name: 'Omega', logo: '/figma-assets/brands/omega.png' },
  { slug: 'cartier', name: 'Cartier', logo: '/figma-assets/brands/cartier.png' },
  { slug: 'breitling', name: 'Breitling', logo: '/figma-assets/brands/breitling.png' },
  { slug: 'casio', name: 'Casio', logo: '/figma-assets/brands/casio.png' },
  { slug: 'hublot', name: 'Hublot', logo: '/figma-assets/brands/hublot.png' },
  { slug: 'tissot', name: 'Tissot', logo: '/figma-assets/brands/tissot.png' },
  { slug: 'iwc', name: 'IWC', logo: '/figma-assets/brands/iwc.png' },
  { slug: 'chanel', name: 'Chanel', logo: '/figma-assets/brands/chanel.png' },
  { slug: 'tag-heuer', name: 'TAG Heuer', logo: '/figma-assets/brands/tag-heuer.png' },
  { slug: 'audemars-piguet', name: 'Audemars Piguet', logo: '/figma-assets/brands/audemars-piguet.png' }
];

export default function BrandSelection({ selectedBrand, onSelect, resolveAsset = src => src }) {
  return (
    <section aria-label="Brand Selection">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[10px]">
        {CURATED_BRAND_CARDS.map((brand) => {
          const isSelected = selectedBrand.toLowerCase() === brand.name.toLowerCase();

          return (
            <button
              key={brand.slug}
              type="button"
              onClick={() => onSelect(isSelected ? 'All' : brand.name)}
              aria-label={brand.name}
              aria-pressed={isSelected}
              className={`isolate flex h-[96px] items-center justify-center overflow-hidden rounded-[12px] transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none focus:bg-neutral-100 focus:shadow-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 sm:h-[109px] ${
                isSelected
                  ? 'bg-neutral-100 shadow-sm'
                  : 'bg-white hover:bg-neutral-100'
              }`}
            >
              {/* Normalize the gray baked into the logo asset before blending with the button's background. */}
              <img
                src={resolveAsset(brand.logo)}
                alt=""
                className="h-auto w-full max-w-[190px] brightness-[1.114] mix-blend-multiply"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
