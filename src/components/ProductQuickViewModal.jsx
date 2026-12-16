import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { getProductVariants } from '../utils/productVariants';
import { getWatchShowcase } from '../utils/watchShowcase';
import { X, ShoppingBag, ShieldCheck, Truck, Award, Sparkles, ExternalLink } from 'lucide-react';
import { ContactPriceButton, WhatsAppAction } from './common/StorefrontAction';
import StorefrontDialog from './common/StorefrontDialog';
import { ProductDataSheet } from './product/ProductSpecifications';
import ProductGallery from './product/ProductGallery';
import QuantityStepper from './product/QuantityStepper';
import VariantSelector from './product/VariantSelector';

export default function ProductQuickViewModal() {
  const { quickViewProduct } = useStore();
  return quickViewProduct ? <ProductQuickView key={quickViewProduct.id} watch={quickViewProduct} /> : null;
}

function ProductQuickView({ watch }) {
  const {
    setQuickViewProduct,
    setIsCartOpen,
    addToCart,
    setIsCheckoutOpen,
    sendQuickProductToWhatsApp,
    navigateToProduct
  } = useStore();

  const [variantIndex, setVariantIndex] = useState(0); // 0 = Variant 1, 1 = Variant 2
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');

  const closeQuickView = () => setQuickViewProduct(null);
  const showcase = getWatchShowcase(watch);

  const variants = getProductVariants(watch);

  const currentVariant = variants[variantIndex] || variants[0];
  const isOutOfStock = watch.stock === 'OUT_OF_STOCK';

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(watch, quantity, {
      name: currentVariant.name,
      price: currentVariant.price
    });
    closeQuickView();
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(watch, quantity, {
      name: currentVariant.name,
      price: currentVariant.price
    });
    closeQuickView();
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderViaWhatsApp = () => {
    if (isOutOfStock) return;
    sendQuickProductToWhatsApp({
      watch,
      variantName: currentVariant.name,
      variantPrice: currentVariant.price,
      quantity
    });
  };

  return (
    <StorefrontDialog
      labelledBy="quick-view-title"
      onDismiss={closeQuickView}
      className="items-center justify-center p-3 backdrop:bg-obsidian-950/80 sm:p-4"
    >
      <div className="flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-[var(--sf-dialog-radius)] bg-[var(--sf-dialog-surface)] shadow-2xl">
        <div className="flex shrink-0 items-center justify-end gap-2 border-b border-neutral-200 px-3 py-1 sm:px-4">
          {navigateToProduct && (
            <button
              type="button"
              onClick={() => {
                closeQuickView();
                navigateToProduct(watch);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-obsidian-800 hover:bg-neutral-100"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4 text-[#008A38]" />
              View Full Page
            </button>
          )}
          <button
            type="button"
            data-dialog-close=""
            onClick={closeQuickView}
            aria-label="Close modal"
            className="grid h-11 w-11 place-items-center rounded-full text-obsidian-800 hover:bg-neutral-100"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="grid min-h-0 grid-cols-1 overflow-y-auto overscroll-contain md:grid-cols-2">

          {/* Left Column: Image Gallery */}
          <div className="min-w-0 p-4 sm:p-6 bg-obsidian-800/5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-obsidian-800/10">
            <ProductGallery product={watch} size="compact" />

            <div className="mt-4 pt-3 border-t border-obsidian-800/10 flex items-center gap-2 text-xs text-obsidian-800/70">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Includes 4K QC inspection video &amp; Timegrapher printout</span>
            </div>
          </div>

          {/* Right Column: Watch Specs & Buying Actions */}
          <div className="p-4 sm:p-6 md:p-8 min-w-0 [overflow-wrap:anywhere] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs uppercase font-bold text-gold-600 tracking-wider">
                  {watch.brand} &middot; {watch.collection}
                </span>
                <span className="text-xs text-obsidian-800/40">&bull;</span>
                <span className="text-xs font-mono text-obsidian-800/60">{watch.modelCode || watch.spu}</span>
              </div>

              <h2 id="quick-view-title" className="text-lg sm:text-xl font-bold uppercase tracking-tight text-obsidian-950 mb-2">
                {watch.name}
              </h2>

              {watch.nickname && (
                <div className="mb-3 p-2.5 bg-amber-50/80 border border-amber-300/60 rounded-xs flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="bg-obsidian-950 text-gold-400 text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                      Nickname: &ldquo;{watch.nickname}&rdquo;
                    </span>
                    {watch.product_id && (
                      <span className="text-[11px] font-mono text-obsidian-800/70">ID: {watch.product_id}</span>
                    )}
                  </div>
                  <p className="text-[10px] text-obsidian-800/75 leading-snug">
                    ⓘ Tên gọi mô tả kiểu dáng, không xác nhận reference hay tính chính hãng (BR-08).
                  </p>
                </div>
              )}

              {/* Price Row -> Contact for Price (Giá: Liên hệ) 1-Click WhatsApp Push */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-obsidian-800/10">
                <ContactPriceButton disabled={isOutOfStock} onClick={handleOrderViaWhatsApp} />
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold px-2.5 py-1">
                  {isOutOfStock ? 'Tạm hết hàng' : 'Bấm để gửi thông tin & nhận báo giá qua WhatsApp'}
                </span>
              </div>

              <div className="mb-5">
                <VariantSelector
                  variants={variants}
                  selectedIndex={variantIndex}
                  onSelect={setVariantIndex}
                />
              </div>

              {/* Specs / Description / Data Sheet / Video Tabs */}
              <div className="border-b border-obsidian-800/10 mb-3 flex flex-wrap gap-2 sm:gap-4 text-xs font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className={`pb-1.5 border-b-2 transition-colors ${
                    activeTab === 'specs'
                      ? 'border-gold-500 text-obsidian-950'
                      : 'border-transparent text-obsidian-800/50 hover:text-obsidian-950'
                  }`}
                >
                  Technical Specs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('editorial')}
                  className={`pb-1.5 border-b-2 transition-colors ${
                    activeTab === 'editorial'
                      ? 'border-gold-500 text-obsidian-950'
                      : 'border-transparent text-obsidian-800/50 hover:text-obsidian-950'
                  }`}
                >
                  Editorial Story
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('datasheet')}
                  className={`pb-1.5 border-b-2 transition-colors ${
                    activeTab === 'datasheet'
                      ? 'border-gold-500 text-obsidian-950'
                      : 'border-transparent text-obsidian-800/50 hover:text-obsidian-950'
                  }`}
                >
                  Data Sheet
                </button>
                {((Array.isArray(watch.videos) && watch.videos.length > 0) || watch.qcVideoVimeoId || watch.qcVideoUrl) && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('video')}
                    className={`pb-1.5 border-b-2 transition-colors flex items-center gap-1 ${
                      activeTab === 'video'
                        ? 'border-crimson-600 text-crimson-600'
                        : 'border-transparent text-obsidian-800/50 hover:text-crimson-600'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson-600 animate-pulse"></span>
                    QC Video {Array.isArray(watch.videos) && watch.videos.length > 0 ? `(${watch.videos.length})` : ''}
                  </button>
                )}
              </div>


              {activeTab === 'specs' && (
                /* Technical Specifications Grid Matching User Screenshot 2 */
                <div className="space-y-4 mb-6 text-xs animate-in fade-in duration-150">
                  {/* Calibre Highlight Box */}
                  <div className="border-l-4 border-obsidian-950 pl-4 py-2.5 bg-neutral-50/90 border-t border-b border-r border-neutral-200/40">
                    <div className="font-mono font-bold text-xs uppercase tracking-wider text-obsidian-950 mb-1 flex items-center justify-between">
                      <span>{showcase.calibre.headline}</span>
                      <span className="text-[10px] bg-gold-500/20 text-gold-700 px-1.5 py-0.5 font-sans font-bold">VERIFIED CALIBRE</span>
                    </div>
                    <p className="text-xs text-obsidian-800/80 mb-2 leading-relaxed">
                      {showcase.calibre.summary}
                    </p>
                    <ul className="space-y-1 text-xs text-obsidian-800/90">
                      {showcase.calibre.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-obsidian-950 font-bold">&bull;</span>
                          <span><strong className="text-obsidian-950 font-semibold">{b.title}:</strong> {b.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3-Column Top Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-obsidian-800/10">
                    {/* The Bezel */}
                    <div className="space-y-1 p-2 bg-neutral-50/50 border border-neutral-200/50">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-obsidian-800/50">
                        {showcase.specs.bezel.label}
                      </div>
                      <div className="font-bold text-xs text-obsidian-950">
                        {showcase.specs.bezel.title}
                      </div>
                      <p className="text-[11px] text-obsidian-800/70 leading-relaxed">
                        {showcase.specs.bezel.desc}
                      </p>
                    </div>

                    {/* Crystal */}
                    <div className="space-y-1 p-2 bg-neutral-50/50 border border-neutral-200/50">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-obsidian-800/50">
                        {showcase.specs.crystal.label}
                      </div>
                      <div className="font-bold text-xs text-obsidian-950">
                        {showcase.specs.crystal.title}
                      </div>
                      <p className="text-[11px] text-obsidian-800/70 leading-relaxed">
                        {showcase.specs.crystal.desc}
                      </p>
                    </div>

                    {/* Case Profile */}
                    <div className="space-y-1 p-2 bg-neutral-50/50 border border-neutral-200/50">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-obsidian-800/50">
                        {showcase.specs.caseProfile.label}
                      </div>
                      <div className="font-bold text-xs text-obsidian-950">
                        {showcase.specs.caseProfile.title}
                      </div>
                      <p className="text-[11px] text-obsidian-800/70 leading-relaxed">
                        {showcase.specs.caseProfile.desc}
                      </p>
                    </div>
                  </div>

                  {/* Bracelet Row */}
                  <div className="p-2.5 bg-neutral-50/50 border border-neutral-200/50 space-y-1">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-obsidian-800/50">
                      {showcase.specs.bracelet.label}
                    </div>
                    <div className="font-bold text-xs text-obsidian-950">
                      {showcase.specs.bracelet.title}
                    </div>
                    <p className="text-[11px] text-obsidian-800/70 leading-relaxed">
                      {showcase.specs.bracelet.desc}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'editorial' && (
                /* Editorial Story & Full Crawled Magazine Layout */
                <div className="mb-6 animate-in fade-in duration-150">
                  <div className="border border-obsidian-800/10 p-4 bg-white max-h-[380px] overflow-y-auto custom-scrollbar">
                    {watch.rawDescriptionHtml ? (
                      <div
                        className="text-xs text-obsidian-900 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: watch.rawDescriptionHtml }}
                      />
                    ) : (
                      <div className="space-y-3">
                        <h3 className="font-heading text-lg font-bold text-obsidian-950">{showcase.titleLine}</h3>
                        <p className="text-xs text-obsidian-800/80 italic">{showcase.tagline}</p>
                        <div className="whitespace-pre-line text-xs font-mono text-obsidian-800 bg-neutral-50 p-3 border">
                          {watch.description}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'datasheet' && (
                <div className="mb-6">
                  <ProductDataSheet product={watch} />
                </div>
              )}

              {activeTab === 'video' && ((Array.isArray(watch.videos) && watch.videos.length > 0) || watch.qcVideoVimeoId || watch.qcVideoUrl) && (
                /* Live QC Movement Video Tab — supports R2 MP4 + Poster (BR-04) and legacy Vimeo */
                <div className="space-y-3 mb-6 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-obsidian-950">Live Calibre Sweep &amp; Timegrapher QC Video</span>
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5">Verified 1:1 Rate</span>
                  </div>
                  {Array.isArray(watch.videos) && watch.videos.length > 0 ? (
                    <div className="space-y-3">
                      {watch.videos.map((vid) => (
                        <div key={vid.video_id || vid.src} className="bg-black border border-obsidian-800/20 overflow-hidden shadow-inner">
                          <video
                            controls
                            preload="metadata"
                            poster={vid.posterUrl}
                            src={vid.url}
                            className="w-full max-h-[340px] object-contain bg-black"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="relative pb-[56.25%] h-0 bg-black border border-obsidian-800/20 overflow-hidden shadow-inner">
                      <iframe
                        src={`https://player.vimeo.com/video/${watch.qcVideoVimeoId || '1155540056'}?autoplay=0&loop=1`}
                        title={watch.name}
                        className="absolute top-0 left-0 w-full h-full"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                  <p className="text-[11px] text-obsidian-800/70 italic">
                    Actual factory footage verifying smooth 28,800 VPH sweep and mechanical functionality. Poster derived from video and excluded from gallery count (BR-04).
                  </p>
                </div>
              )}

            </div>

            {/* Buying Action Controls */}
            <div className="space-y-3 pt-3 border-t border-obsidian-800/10">
              
              {/* Primary 1-Click WhatsApp Order CTA (CJM: Chốt & Gửi thông tin trực tiếp cho Sale) */}
              {!isOutOfStock && (
                <WhatsAppAction onClick={handleOrderViaWhatsApp} className="w-full text-left">
                  Liên hệ báo giá &amp; đặt hàng qua WhatsApp &middot; 4K QC
                </WhatsAppAction>
              )}

              {/* Secondary Cart & Buy Now Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-32 shrink-0">
                  <QuantityStepper value={quantity} onChange={setQuantity} disabled={isOutOfStock} />
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    isOutOfStock
                      ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                      : 'bg-obsidian-950 hover:bg-obsidian-800 text-white'
                  }`}
                >
                  {isOutOfStock ? (
                    <span>Currently Out of Stock</span>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-gold-400" />
                      <span>Add To Cart &middot; Giá: Liên hệ</span>
                    </>
                  )}
                </button>
              </div>

              {!isOutOfStock && (
                <button
                  onClick={handleBuyNow}
                  className="w-full py-3 bg-gold-500 hover:bg-gold-400 text-obsidian-950 text-xs font-extrabold uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Buy Now &amp; Proceed To Checkout</span>
                </button>
              )}

              <div className="text-[11px] text-center text-obsidian-800/60 flex items-center justify-center gap-4 pt-1">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-600" /> Free Priority Air Express
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-gold-600" /> 2-Year Calibre Warranty
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </StorefrontDialog>
  );
}
