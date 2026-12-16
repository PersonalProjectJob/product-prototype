import React, { useEffect, useState } from 'react';

import { Award, Check, ShieldCheck, Sparkles, Star, Truck, Zap } from 'lucide-react';

import { useStore } from '../../context/StoreContext';
import { getProductVariants } from '../../utils/productVariants';
import FaqSection from '../common/FaqSection';
import WhatsAppIcon from '../common/WhatsAppIcon';
import ProductCard from '../ProductCard';
import ProductOverview from './ProductOverview';

const PRODUCT_FAQS = [
  {
    q: 'How long does shipping take?',
    a: 'Standard priority shipping takes between 3 to 7 business days worldwide. After receiving your 4K Timegrapher QC approval, tracking is dispatched via DHL Express or FedEx Priority within 24 to 48 hours.'
  },
  {
    q: 'Does my piece come in any packaging?',
    a: 'Yes. Every timepiece arrives in an anti-magnetic, shockproof travel vault box with warranty card, serial tag, and 4K inspection verification certificate. High-end genuine gift presentation boxes are available upon request.'
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we provide worldwide insured door-to-door delivery across North America, Europe, Australia, and Asia. All packages are insured and pass customs smoothly through our private concierge logistics network.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept direct bank transfers, cryptocurrency (USDT / BTC / ETH for maximum privacy with a 5% discount), and credit cards via secure escrow on WhatsApp VIP Concierge.'
  }
];

export default function ProductDetailPage({ product, onBackToHome }) {
  if (!product) return null;
  return <ProductDetail key={product.id} product={product} onBackToHome={onBackToHome} />;
}

function ProductDetail({ product, onBackToHome }) {
  const { sendQuickProductToWhatsApp, products, setSelectedBrand } = useStore();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const variants = getProductVariants(product);

  const currentVariant = variants[selectedVariantIndex] || variants[0];
  const ds = product.dataSheet || {};
  const showcase = product.richShowcase;

  const calibreInfo = showcase?.calibre || {
    headline: `POWERED BY ${product.movement?.toUpperCase() || 'CUSTOM SWISS CALIBRE'}`,
    summary: `Engineered according to genuine tolerances. Powered by a calibrated automatic mechanical calibre tuned for lasting durability and timegrapher accuracy.`,
    bullets: [
      { title: 'Power Reserve Guarantee', desc: 'Extended autonomous running power with optimized mainspring barrel geometry.' },
      { title: 'High-Beat 28,800 VPH', desc: 'Smooth sweeping second hand mimicking authentic mechanical fluidity.' },
      { title: 'Electronic Timegrapher Regulation', desc: 'Regulated to within ±3 seconds per day for optimum chronometric performance.' }
    ]
  };

  const specCards = showcase?.specs ? [
    { label: showcase.specs.bezel.label || 'THE BEZEL', title: showcase.specs.bezel.title, desc: showcase.specs.bezel.desc },
    { label: showcase.specs.crystal.label || 'THE CRYSTAL', title: showcase.specs.crystal.title, desc: showcase.specs.crystal.desc },
    { label: showcase.specs.caseProfile.label || 'CASE PROFILE', title: showcase.specs.caseProfile.title, desc: showcase.specs.caseProfile.desc },
    { label: showcase.specs.bracelet.label || 'BRACELET', title: showcase.specs.bracelet.title, desc: showcase.specs.bracelet.desc }
  ] : [
    { label: 'THE BEZEL', title: ds.bezel || product.bezel || 'Cerachrom Ceramic Bezel', desc: 'Scratch-resistant rotatable bezel with laser-etched markers and platinum/gold PVD deposition.' },
    { label: 'THE CRYSTAL', title: product.crystal || 'Scratch-Proof Sapphire', desc: 'High-purity synthetic corundum sapphire crystal with internal anti-reflective coating.' },
    { label: 'CASE PROFILE', title: ds.caseDimensions || `${product.caseSize || '42 mm'} Case`, desc: `Crafted from ${ds.caseMaterial || product.material || 'Solid 904L Oystersteel'} with satin-brushed surfaces and mirror-polished chamfers.` },
    { label: 'BRACELET', title: ds.bracelet || product.bracelet || 'Solid Oyster / Jubilee Bracelet', desc: 'Solid links with patented comfort extension and folding safety clasp.' }
  ];

  const fullDataSheet = [
    { label: 'Model Reference', value: ds.modelReference || product.modelCode || product.spu || 'N/A' },
    { label: 'Factory / Edition', value: ds.factoryVersion || product.factory || 'VS / Clean Factory' },
    { label: 'Movement / Calibre', value: ds.movement || product.movement || 'Swiss Movement', highlight: true },
    { label: 'Bezel', value: ds.bezel || product.bezel || 'High-grade Ceramic / Steel' },
    { label: 'Dial Color', value: ds.dial || product.dial_color || product.dial || 'Custom Guilloche / Sunburst' },
    { label: 'Case Material', value: ds.caseMaterial || product.material || 'Solid 904L Stainless Steel' },
    { label: 'Case Dimensions', value: ds.caseDimensions || `${product.caseSize || '42 mm'} x 12.5 mm` },
    { label: 'Bracelet / Strap', value: ds.bracelet || product.bracelet || 'Solid Steel with Micro-Adjustment' },
    { label: 'Water Resistance', value: ds.waterResistance || product.waterResistance || '50m / 5 ATM Tested', highlight: true }
  ];

  // Find related watches from same brand
  const relatedWatches = products
    .filter((p) => p.brand === product.brand && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-[#008A38] selection:text-white">
      <ProductOverview
        product={product}
        variants={variants}
        selectedIndex={selectedVariantIndex}
        onSelect={setSelectedVariantIndex}
      />

      {/* ================= FULL RESPONSIVE HOROLOGICAL SPECS & CALIBRE BENCHMARK ================= */}
      <div id="full-editorial-specs" className="border-t border-gray-100 bg-[#FBFBFA] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#008A38]/10 text-[#008A38] text-[11px] font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Deep Dive Horological Engineering</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight">
              {showcase?.titleLine || `${product.brand} ${product.name}: Technical Breakdown`}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2.5 leading-relaxed">
              {showcase?.tagline || `Comprehensive technical teardown and micro-engineering specifications for ${product.brand} • ${ds.modelReference || product.name}`}
            </p>
          </div>

          {/* 4 Technical Specifications Cards (Bezel, Crystal, Case, Bracelet) */}
          {/* Responsive Grid: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14">
            {specCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-xs hover:border-[#008A38]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#008A38] block mb-2">
                    {card.label}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-black mb-2 leading-snug">
                    {card.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 2-Column Responsive Layout: Calibre Teardown (Left) + Benchmark Data Sheet (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Calibre Mechanism Breakdown (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Calibre Architecture Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#008A38]" />
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs uppercase font-extrabold text-[#008A38] tracking-widest">
                    Mechanism Teardown
                  </span>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-black mb-2">
                  {calibreInfo.headline}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                  {calibreInfo.summary}
                </p>

                {/* Bullets */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  {calibreInfo.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#008A38]/10 text-[#008A38] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-black">{bullet.title}: </span>
                        <span className="text-gray-600">{bullet.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Movement QC Video Teaser or Embed (if available) */}
              {(product.qcVideoVimeoId || product.qcVideoUrl) && (
                <div className="bg-black text-white rounded-2xl p-6 border border-white/10 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                        Live 4K Movement Inspection &amp; Timegrapher
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">
                      28,800 VPH Benchmark
                    </span>
                  </div>

                  {product.qcVideoVimeoId ? (
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-neutral-900">
                      <iframe
                        src={`https://player.vimeo.com/video/${product.qcVideoVimeoId}?autoplay=0&loop=1`}
                        title={product.name}
                        className="w-full h-full"
                        allow="fullscreen"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <div>
                        <span className="text-xs font-bold text-white block">Video Timegrapher QC Available</span>
                        <span className="text-[11px] text-gray-400">Request raw 4K clip of this exact unit on WhatsApp</span>
                      </div>
                      <button
                        onClick={() => sendQuickProductToWhatsApp(product, 'Request 4K QC Video', currentVariant.price)}
                        className="px-3.5 py-2 bg-[#008A38] hover:bg-[#00742f] text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Request QC</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Right Column: Full Technical Data Sheet (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <div className="p-4 sm:p-5 bg-gray-50 border-b border-gray-200/70 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-black">
                      Technical Data Sheet
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#008A38] bg-[#008A38]/10 px-2 py-0.5 rounded">
                    1:1 Verified
                  </span>
                </div>

                <div className="divide-y divide-gray-100 text-xs">
                  {fullDataSheet.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className={`flex items-center justify-between p-3.5 sm:px-5 transition-colors ${
                        item.highlight ? 'bg-[#008A38]/5' : dIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                      }`}
                    >
                      <span className="font-semibold text-gray-500 w-2/5 sm:w-1/3">
                        {item.label}
                      </span>
                      <span className={`w-3/5 sm:w-2/3 text-right font-mono text-xs ${
                        item.highlight ? 'font-bold text-[#008A38]' : 'text-black font-medium'
                      }`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality & Pre-Shipping Guarantee Box */}
              <div className="p-5 bg-[#008A38]/5 border border-[#008A38]/20 rounded-2xl flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#008A38] flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-black block mb-1">Our "No-Lemon" Pre-Shipment Promise</span>
                  <p className="text-gray-600 leading-relaxed">
                    Prior to dispatch, your timepiece is calibrated on digital Timegrapher machines. We provide free regulation, pressure testing, and personalized WhatsApp QC video before handing off to DHL Express.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ================= 4 PILLARS OF TRUST (matching Framer site) ================= */}
      <div className="bg-gray-50 border-y border-gray-100 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-white rounded-xl border border-gray-200/60 shadow-sm flex flex-col items-center gap-2">
            <Award className="w-6 h-6 text-[#008A38]" />
            <h4 className="font-extrabold text-sm text-black">25+ Years in Industry</h4>
            <p className="text-[11px] text-gray-500">Unrivaled expertise in Swiss clone watchmaking</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-200/60 shadow-sm flex flex-col items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#008A38]" />
            <h4 className="font-extrabold text-sm text-black">5 Years Warranty Option</h4>
            <p className="text-[11px] text-gray-500">Comprehensive movement service &amp; parts protection</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-200/60 shadow-sm flex flex-col items-center gap-2">
            <Truck className="w-6 h-6 text-[#008A38]" />
            <h4 className="font-extrabold text-sm text-black">FREE Shipping Over $500</h4>
            <p className="text-[11px] text-gray-500">Express delivery with discrete tracking</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-200/60 shadow-sm flex flex-col items-center gap-2">
            <Zap className="w-6 h-6 text-[#008A38]" />
            <h4 className="font-extrabold text-sm text-black">100% Secure Payment</h4>
            <p className="text-[11px] text-gray-500">Direct WhatsApp Concierge &amp; Escrow Available</p>
          </div>
        </div>
      </div>

      {/* ================= CLIENT TESTIMONIALS (matching Framer site "Our Clients") ================= */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-extrabold text-[#008A38] tracking-widest">
            Verified Experiences
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black mt-1">
            What Our Clients Say
          </h2>
          <p className="text-xs text-gray-500 mt-2">
            Real feedback from watch collectors and connoisseurs worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-xs text-gray-700 italic leading-relaxed">
                "My experience with Ben Thanh Luxury has been outstanding so far. Riley was quick to answer all questions, nothing but praise for him. The 4K QC video prior to shipping gave me total confidence!"
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 mt-4 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-black block">Collin Bloch</span>
                <span className="text-[11px] text-gray-400">Restaurateur, Geneva</span>
              </div>
              <span className="text-[10px] font-mono text-[#008A38] font-bold">Rolex GMT-Master II</span>
            </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-xs text-gray-700 italic leading-relaxed">
                "The Seamaster Diver 300M in Moonshine Gold exceeded all expectations. Laser ceramic dial waves, exact weight, and the Dandong 8800 movement runs within +1 sec/day on my timegrapher."
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 mt-4 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-black block">Marcus Vance</span>
                <span className="text-[11px] text-gray-400">Architect, London</span>
              </div>
              <span className="text-[10px] font-mono text-[#008A38] font-bold">Omega Seamaster 300M</span>
            </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-xs text-gray-700 italic leading-relaxed">
                "Third purchase from Ben Thanh. Customer service on WhatsApp is fast and polite. Express delivery reached Sydney in 4 days with customs clearance already handled."
              </p>
            </div>
            <div className="pt-4 border-t border-gray-200 mt-4 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-black block">Alexander Wright</span>
                <span className="text-[11px] text-gray-400">Collector, Sydney</span>
              </div>
              <span className="text-[10px] font-mono text-[#008A38] font-bold">Patek Philippe 5711</span>
            </div>
          </div>
        </div>
      </div>

      <FaqSection
        id="product-faq"
        name="product-faq"
        title={(
          <>
            <span className="block">Questions About</span>{' '}
            <span className="block">Your Choices</span>
          </>
        )}
        items={PRODUCT_FAQS}
      />

      {/* ================= RELATED WATCHES / KEEP BROWSING ================= */}
      {relatedWatches.length > 0 && (
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase font-extrabold text-[#008A38] tracking-widest">
                More From {product.brand}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-black">
                Related Timepieces
              </h3>
            </div>
            <button
              onClick={() => {
                if (setSelectedBrand) setSelectedBrand(product.brand);
                onBackToHome();
                setTimeout(() => {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-xs font-bold text-[#008A38] hover:underline"
            >
              View Full Collection &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedWatches.map((w) => (
              <ProductCard key={w.id} watch={w} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
