import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';

import { useStore } from '../context/StoreContext';
import { getMegaMenuStock } from '../data/megaMenuStock';
import NavbarSearch from './NavbarSearch';
import WhatsAppIcon from './common/WhatsAppIcon';

const BRANDS = [
  'Rolex', 'Chanel', 'Patek Philippe', 'Cartier', 'Omega', 'Breitling',
  'IWC', 'TAG Heuer', 'Audemars Piguet', 'Rado', 'Casio', 'Tudor'
];

const FEATURED_COLLECTIONS = {
  Rolex: [
    { title: 'Cosmograph Daytona', collection: 'Daytona', stockImage: 'cosmograph-daytona.png' },
    { collection: 'Day-Date', stockImage: 'day-date.png' },
    { title: 'Deepsea', collection: 'Sea-Dweller', query: 'Deepsea', stockImage: 'deepsea.png' },
    { collection: 'GMT-Master II', stockImage: 'gmt-master-ii.png' },
    { collection: 'Land-Dweller', stockImage: 'land-dweller.png' },
    { collection: 'Oyster Perpetual', stockImage: 'oyster-perpetual.png' },
    { collection: 'Sky-Dweller', stockImage: 'sky-dweller.png' },
    { collection: 'Sea-Dweller', nameMatch: /^(?!.*deepsea)/i, stockImage: 'sea-dweller.png' },
    { collection: 'Yacht-Master', nameMatch: /^(?!.*yacht.master ii)/i, stockImage: 'yacht-master.png' },
    { title: 'Yacht-Master II', collection: 'Yacht-Master', query: 'Yacht-Master II', stockImage: 'yacht-master-ii.png' }
  ],
  Omega: [
    { title: 'Aqua Terra 150M', collection: 'Seamaster', query: 'Aqua Terra', stockImage: 'aqua-terra.png' },
    { title: 'Diver 300M', collection: 'Seamaster', query: 'Diver 300M', stockImage: 'diver-300m.png' },
    { title: 'Planet Ocean', collection: 'Seamaster', query: 'Planet Ocean', stockImage: 'planet-ocean.png' },
    { title: 'Heritage Models', collection: 'Seamaster', query: 'Seamaster 300 ', stockImage: 'seamaster-heritage.png' },
    { title: 'Moonwatch', collection: 'Speedmaster', query: 'Moonwatch', stockImage: 'moonwatch.png' },
    { title: 'Heritage Models', collection: 'Speedmaster', query: 'Speedmaster ’57', stockImage: 'speedmaster-heritage.png' },
    { title: 'Dark Side of the Moon', collection: 'Speedmaster', query: 'Dark Side of the Moon', stockImage: 'dark-side-of-the-moon.png' },
    { title: 'Speedmaster 38', collection: 'Speedmaster', query: 'Speedmaster 38', stockImage: 'speedmaster-38.png' },
    { collection: 'Constellation', stockImage: 'constellation.png' },
    { title: 'Prestige', collection: 'De Ville', query: 'Prestige', stockImage: 'prestige.png' }
  ]
};

const NAV_WIDTH = 'mx-auto max-w-[1320px] px-4 min-[1024px]:px-10';
const FOCUS_FILL = 'focus-visible:[outline:none] forced-colors:focus-visible:[forced-color-adjust:none] forced-colors:focus-visible:!bg-[Highlight] forced-colors:focus-visible:!text-[HighlightText]';
const LIGHT_FOCUS = `${FOCUS_FILL} focus-visible:bg-[var(--sf-focus)] focus-visible:text-[var(--sf-focus-text)]`;
const MENU_FOCUS = `rounded-md transition-colors ${LIGHT_FOCUS}`;
const SELECTED_BRAND = 'bg-[var(--sf-selection)] font-semibold text-[var(--sf-action)]';
const BRAND_BUTTON = `flex min-h-11 w-full items-center justify-between gap-1 px-2.5 text-left text-sm hover:text-[#00742f] ${MENU_FOCUS}`;
const DESKTOP_LINK = `inline-flex min-h-11 items-center whitespace-nowrap px-6 text-sm font-semibold hover:bg-[var(--sf-selection)] hover:text-[var(--sf-action)] ${MENU_FOCUS}`;
const COMPACT_LINK = `flex min-h-16 w-full items-center justify-between px-2.5 text-left text-sm font-bold hover:bg-[var(--sf-selection)] hover:text-[var(--sf-action)] ${MENU_FOCUS}`;
const PANEL_HEIGHT = 'max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain';
const HOVER_DISMISS_DELAY = 160;
const SCROLL_THRESHOLD = 8;
const CTA_MESSAGE = 'Xin chào Thanh Phuong Luxury Watch, tôi cần tư vấn đồng hồ!';

function getCollectionCards(products, brand) {
  const brandProducts = products.filter((watch) => watch.brand?.toLowerCase() === brand.toLowerCase());
  const featured = FEATURED_COLLECTIONS[brand];
  if (!featured) {
    const collections = [...new Set(brandProducts.map((watch) => watch.collection))]
      .filter(Boolean)
      .slice(0, 10)
      .map((collection) => ({ collection, stockImage: getMegaMenuStock(brand, collection) }));
    const brandImage = getMegaMenuStock(brand);
    if (brandImage && !collections.some(({ stockImage }) => stockImage)) {
      return [{ collection: 'All', title: `${brand} watches`, stockImage: brandImage }, ...collections];
    }
    return collections;
  }

  return featured.filter(({ collection, query, nameMatch }) =>
    brandProducts.some((watch) =>
      watch.collection === collection &&
      (!query || watch.name?.toLowerCase().includes(query.toLowerCase())) &&
      (!nameMatch || nameMatch.test(watch.name))
    )
  ).map((card) => ({ ...card, stockImage: `/figma-assets/navbar/${card.stockImage}` }));
}

function BrandChoices({ activeBrand, preview = false, onSelect }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 min-[1024px]:gap-x-7">
      {BRANDS.map((brand) => (
        <li key={brand}>
          <button
            type="button"
            className={`${BRAND_BUTTON} ${activeBrand === brand ? SELECTED_BRAND : 'text-neutral-600'}`}
            aria-pressed={preview ? activeBrand === brand : undefined}
            aria-current={!preview && activeBrand === brand ? 'true' : undefined}
            onClick={() => onSelect(brand)}
          >
            {brand}
            {activeBrand === brand && <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const {
    getWhatsAppContactUrl,
    navigateToBrands,
    navigateToHome,
    navigateToProduct,
    products,
    route,
    searchQuery,
    selectedBrand,
    setSearchQuery
  } = useStore();
  const [openMenu, setOpenMenu] = useState(null);
  const [compactBrandsOpen, setCompactBrandsOpen] = useState(false);
  const [previewBrand, setPreviewBrand] = useState('Omega');
  const [sectionId, setSectionId] = useState(null);
  const [isHidden, setIsHidden] = useState(false);
  const [compactPanelHeight, setCompactPanelHeight] = useState(null);
  const headerRef = useRef(null);
  const desktopBrandsRef = useRef(null);
  const compactMenuRef = useRef(null);
  const compactBrandsRef = useRef(null);
  const hoverCloseTimer = useRef(null);

  const desktopOpen = openMenu === 'desktop' || openMenu === 'desktop-hover';
  const compactOpen = openMenu === 'compact';
  const collectionCards = desktopOpen ? getCollectionCards(products, previewBrand) : [];
  const hasStockCards = collectionCards.some(({ stockImage }) => stockImage);
  const contactUrl = getWhatsAppContactUrl(CTA_MESSAGE);

  function closeMenus() {
    window.clearTimeout(hoverCloseTimer.current);
    setOpenMenu(null);
    setCompactBrandsOpen(false);
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    let previousY = Math.max(window.scrollY, 0);
    const closeOnOutsidePress = (event) => {
      if (!headerRef.current?.contains(event.target)) closeMenus();
    };
    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      const distance = currentY - previousY;

      if (currentY <= SCROLL_THRESHOLD) {
        previousY = currentY;
        setIsHidden(false);
        return;
      }

      if (Math.abs(distance) < SCROLL_THRESHOLD) return;

      previousY = currentY;
      const movingDown = distance > 0;
      setIsHidden(movingDown);
      if (movingDown && !headerRef.current?.querySelector(':focus-visible, input:focus')) closeMenus();
    };

    desktop.addEventListener('change', closeMenus);
    document.addEventListener('pointerdown', closeOnOutsidePress);
    window.addEventListener('popstate', closeMenus);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(hoverCloseTimer.current);
      desktop.removeEventListener('change', closeMenus);
      document.removeEventListener('pointerdown', closeOnOutsidePress);
      window.removeEventListener('popstate', closeMenus);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useLayoutEffect(() => {
    if (!compactOpen) return;

    const viewport = window.visualViewport;
    const fitCompactPanel = () => {
      const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const headerBottom = headerRef.current.getBoundingClientRect().bottom;
      setCompactPanelHeight(Math.max(0, viewportBottom - headerBottom));
    };

    fitCompactPanel();
    window.addEventListener('scroll', fitCompactPanel, { passive: true });
    window.addEventListener('resize', fitCompactPanel);
    viewport?.addEventListener('resize', fitCompactPanel);
    return () => {
      window.removeEventListener('scroll', fitCompactPanel);
      window.removeEventListener('resize', fitCompactPanel);
      viewport?.removeEventListener('resize', fitCompactPanel);
    };
  }, [compactOpen]);

  useEffect(() => {
    if (!sectionId) return;
    const section = document.getElementById(sectionId);
    if (section) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - headerRef.current.offsetHeight,
        behavior: prefersReducedMotion ? 'instant' : 'smooth'
      });
    }
    setSectionId(null);
  }, [route, sectionId]);

  function goHome() {
    closeMenus();
    navigateToHome();
  }

  function goToSection(id) {
    closeMenus();
    if (route.page !== 'home') navigateToHome();
    setSectionId(id);
  }

  function selectBrand(brand, collection, query) {
    closeMenus();
    setSearchQuery('');
    navigateToBrands(brand, collection, query);
  }

  function openDesktopBrands(mode) {
    if (!desktopOpen) {
      setPreviewBrand(BRANDS.includes(selectedBrand) ? selectedBrand : 'Omega');
    }
    setOpenMenu(mode);
  }

  function dismissHoveredBrands(event) {
    if (event.pointerType !== 'mouse' || openMenu !== 'desktop-hover') return;
    const region = event.currentTarget;
    window.clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = window.setTimeout(() => {
      if (!region.querySelector(':focus-visible')) {
        setOpenMenu((menu) => menu === 'desktop-hover' ? null : menu);
      }
    }, HOVER_DISMISS_DELAY);
  }

  function submitSearch(query) {
    closeMenus();
    setSearchQuery(query);
    navigateToBrands('All');
  }

  function selectSearchResult(product) {
    closeMenus();
    navigateToProduct(product);
  }

  function handleEscape(event) {
    if (event.key !== 'Escape' || !openMenu) return;
    event.preventDefault();

    if (compactOpen && compactBrandsOpen) {
      setCompactBrandsOpen(false);
      compactBrandsRef.current.focus();
      return;
    }

    closeMenus();
    (desktopOpen ? desktopBrandsRef : compactMenuRef).current.focus();
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 bg-white shadow-sm focus-within:z-[42] transition-[transform,opacity] duration-200 motion-reduce:transition-none ${openMenu ? 'z-[41]' : 'z-40 rounded-b-xl'} ${
        isHidden && !openMenu
          ? 'pointer-events-none -translate-y-full opacity-0 has-[:is(:focus-visible,input:focus)]:pointer-events-auto has-[:is(:focus-visible,input:focus)]:translate-y-0 has-[:is(:focus-visible,input:focus)]:opacity-100'
          : ''
      }`}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={handleEscape}
    >
      <div className={`flex h-[72px] items-center justify-between gap-1 ${NAV_WIDTH}`}>
        <button type="button" onClick={goHome} className={`-mx-2 flex min-h-11 shrink-0 items-center px-2 ${MENU_FOCUS}`}>
          <img src="/figma-assets/benthanh-logo.png" alt="Ben Thanh Luxury home" width="81" height="40" />
        </button>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 self-stretch min-[1024px]:flex min-[1320px]:gap-4">
          <button type="button" onClick={goHome} className={DESKTOP_LINK} aria-current={route.page === 'home' ? 'page' : undefined}>Home</button>
          <div
            className="flex items-center self-stretch"
            onPointerEnter={() => window.clearTimeout(hoverCloseTimer.current)}
            onPointerLeave={dismissHoveredBrands}
            onBlur={(event) => {
              const region = event.currentTarget;
              if (openMenu === 'desktop-hover' && !region.contains(event.relatedTarget) && !region.matches(':hover')) closeMenus();
            }}
          >
            <button
              ref={desktopBrandsRef}
              type="button"
              className={`gap-2 ${DESKTOP_LINK} ${desktopOpen ? SELECTED_BRAND : ''}`}
              aria-expanded={desktopOpen}
              aria-controls="navbar-brand-panel"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && !desktopOpen && !headerRef.current?.querySelector('[role="combobox"][aria-expanded="true"]')) {
                  openDesktopBrands('desktop-hover');
                }
              }}
              onClick={() => openMenu === 'desktop' ? closeMenus() : openDesktopBrands('desktop')}
            >
              Brands <ChevronDown aria-hidden="true" className={`h-4 w-4 ${desktopOpen ? 'rotate-180' : ''}`} />
            </button>

            <div
              id="navbar-brand-panel"
              hidden={!desktopOpen}
              className={`absolute inset-x-0 top-full rounded-b-xl bg-[#e7e6e4] bg-[radial-gradient(ellipse_at_9%_0%,#fcf5e9_0%,transparent_52%),radial-gradient(ellipse_at_25%_94%,#fff_0%,transparent_51%),radial-gradient(ellipse_at_100%_88%,#fcf6eb_0%,transparent_58%)] shadow-md ${PANEL_HEIGHT}`}
            >
              {desktopOpen && (
                <div className={`grid grid-cols-[minmax(14rem,27%)_minmax(0,1fr)] items-start gap-8 pb-10 pt-6 min-[1320px]:grid-cols-[25%_minmax(0,1fr)] min-[1320px]:gap-6 ${NAV_WIDTH}`}>
                  <div>
                    <button type="button" onClick={() => selectBrand('All')} className={`mb-1 flex min-h-10 items-center px-2.5 text-left text-sm hover:text-[#008A38] ${MENU_FOCUS}`}>
                      Luxury Watch Brands
                    </button>
                    <BrandChoices activeBrand={previewBrand} preview onSelect={setPreviewBrand} />
                  </div>

                  <div className="min-w-0">
                    <button type="button" onClick={() => selectBrand(previewBrand)} className={`mb-2 inline-flex min-h-10 items-center gap-3 px-2.5 text-left text-sm hover:text-[#008A38] ${MENU_FOCUS}`}>
                      All {previewBrand} Collections <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <ul className={`grid gap-x-3 ${hasStockCards
                      ? 'grid-cols-4 gap-y-6 min-[1152px]:grid-cols-5 min-[1320px]:grid-cols-6'
                      : 'grid-cols-2 gap-y-2 min-[1152px]:grid-cols-3'
                    }`}>
                      {collectionCards.map(({ collection, title = collection, query, stockImage }) => (
                        <li key={query || collection}>
                          <button
                            type="button"
                            onClick={() => selectBrand(previewBrand, collection, query)}
                            className={`flex w-full flex-col gap-2 text-left hover:text-[#008A38] ${MENU_FOCUS} ${stockImage ? '' : 'min-h-11 justify-center px-2.5'}`}
                          >
                            {stockImage && (
                              <div className="isolate w-full overflow-hidden rounded bg-neutral-200">
                                <img
                                  src={stockImage}
                                  alt=""
                                  decoding="async"
                                  className={`w-full ${previewBrand === 'Rolex'
                                    ? 'aspect-[7/8] object-cover'
                                    : previewBrand === 'Omega'
                                      ? 'aspect-[9/10] object-contain p-[10%]'
                                      : 'aspect-[7/8] object-contain p-[6%] mix-blend-multiply'
                                  }`}
                                />
                              </div>
                            )}
                            <span className="text-sm leading-snug">
                              {previewBrand === 'Omega' && title !== collection && <span className="block text-xs">{collection}</span>}
                              {title}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button type="button" onClick={() => goToSection('why-us-light')} className={DESKTOP_LINK}>Why Us</button>
          <button type="button" onClick={() => goToSection('footer')} className={DESKTOP_LINK}>Contact</button>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <NavbarSearch
            query={searchQuery}
            products={products}
            onChange={setSearchQuery}
            onSubmit={submitSearch}
            onSelect={selectSearchResult}
            onSearch={closeMenus}
            className="hidden w-40 min-[1024px]:block min-[1200px]:w-48"
            dropdownClassName="min-[1024px]:w-80"
          />
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-neutral-100 px-4 text-sm font-semibold text-[#008A38] transition-colors hover:bg-neutral-200 max-[359px]:px-2.5 min-[1024px]:bg-[#008A38] min-[1024px]:text-white min-[1024px]:hover:bg-[#00742f] min-[1024px]:focus-visible:bg-[#005b2a] min-[1024px]:focus-visible:text-white ${LIGHT_FOCUS}`}
          >
            Message Store <span aria-hidden="true"><WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" /></span>
          </a>
          <button
            ref={compactMenuRef}
            type="button"
            aria-label={compactOpen ? 'Close menu' : 'Open menu'}
            aria-controls="navbar-compact-panel"
            aria-expanded={compactOpen}
            onClick={() => compactOpen ? closeMenus() : setOpenMenu('compact')}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors focus-visible:border-transparent min-[1024px]:hidden ${LIGHT_FOCUS} ${compactOpen ? 'border-neutral-200 text-neutral-950 hover:bg-neutral-100' : 'border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800'}`}
          >
            {compactOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className="px-4 pb-2 min-[1024px]:hidden">
        <NavbarSearch
          query={searchQuery}
          products={products}
          onChange={setSearchQuery}
          onSubmit={submitSearch}
          onSelect={selectSearchResult}
          onSearch={closeMenus}
        />
      </div>

      <nav
        id="navbar-compact-panel"
        aria-label="Main navigation"
        hidden={!compactOpen}
        className={`absolute inset-x-0 top-full rounded-b-xl bg-white px-4 pb-4 pt-2 shadow-md min-[1024px]:hidden ${PANEL_HEIGHT}`}
        style={{ maxHeight: compactPanelHeight ?? undefined }}
      >
        <button type="button" onClick={goHome} className={COMPACT_LINK} aria-current={route.page === 'home' ? 'page' : undefined}>Home</button>
        <button
          ref={compactBrandsRef}
          type="button"
          className={COMPACT_LINK}
          aria-expanded={compactBrandsOpen}
          aria-controls="navbar-compact-brands"
          onClick={() => setCompactBrandsOpen(!compactBrandsOpen)}
        >
          Brands <ChevronRight aria-hidden="true" className={`h-4 w-4 ${compactBrandsOpen ? 'rotate-90' : ''}`} />
        </button>
        <div id="navbar-compact-brands" hidden={!compactBrandsOpen}>
          <BrandChoices activeBrand={selectedBrand} onSelect={selectBrand} />
          <button
            type="button"
            onClick={() => selectBrand('All')}
            aria-current={selectedBrand === 'All' ? 'true' : undefined}
            className={`${BRAND_BUTTON} ${selectedBrand === 'All' ? SELECTED_BRAND : 'font-semibold'}`}
          >
            All Brands <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <button type="button" onClick={() => goToSection('why-us-light')} className={COMPACT_LINK}>Why Us</button>
        <button type="button" onClick={() => goToSection('footer')} className={COMPACT_LINK}>Contact Us</button>
      </nav>
    </header>
  );
}
