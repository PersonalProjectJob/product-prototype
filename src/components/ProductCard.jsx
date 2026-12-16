import React, { useEffect, useRef, useState } from 'react';
import { Check, Eye, Play, ShoppingBag } from 'lucide-react';
import { useStore, getFigmaWatchThumbnail } from '../context/StoreContext';
import { getProductVariants } from '../utils/productVariants';
import { ContactPriceButton } from './common/StorefrontAction';
import WhatsAppIcon from './common/WhatsAppIcon';

const TONES = {
  light: {
    frame: 'bg-[#F8F9FA] border border-gray-100 group-hover:shadow-lg',
    brand: 'bg-[#0D0D0D]',
    code: 'text-neutral-600',
    title: 'text-[#0D0D0D]',
    note: 'text-neutral-600',
  },
  dark: {
    frame: 'bg-neutral-900 border border-white/10 group-hover:border-white/25',
    brand: 'bg-[#008A38]',
    code: 'text-neutral-400',
    title: 'text-neutral-200',
    note: 'text-neutral-400',
  },
};

function isLogoOrPlaceholder(url) {
  if (!url || typeof url !== 'string') return true;
  if (url.includes('932e9558f0dc5') || url.includes('1f65403e05')) return true;
  if (url.includes('images.unsplash.com')) return true;
  if (url.includes('819e9bbafa326f2613358e0363f1a65638564f6d0ff9246c7f8874043a1e936d')) return true;
  return false;
}

const OVERLAY_BUTTON = 'grid size-11 place-items-center rounded-full shadow-md transition-transform enabled:hover:scale-105 disabled:opacity-50';

export default function ProductCard(props) {
  const { navigateToProduct, setQuickViewProduct, addToCart, sendQuickProductToWhatsApp } = useStore();
  const { watch } = props;
  const variant = getProductVariants(watch)[1];
  return (
    <ProductCardView
      {...props}
      onOpen={() => navigateToProduct(watch)}
      onPreview={() => setQuickViewProduct(watch)}
      onAdd={() => addToCart(watch, 1, variant)}
      onContact={() => sendQuickProductToWhatsApp(watch, variant.name, variant.price)}
    />
  );
}

export function ProductCardView({ watch, tone = 'light', onOpen, onPreview, onAdd, onContact }) {
  const soldOut = watch.stock === 'OUT_OF_STOCK';
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const resetTimer = useRef(null);
  const styles = TONES[tone] || TONES.light;

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const fallbackImg = getFigmaWatchThumbnail(watch);
  const rawImages = Array.isArray(watch.images) && watch.images.length > 0
    ? watch.images
    : (watch.primaryImage ? [watch.primaryImage] : []);
  const cleanImages = rawImages.filter(img => !isLogoOrPlaceholder(img));
  const mainImg = watch.primaryImage && !isLogoOrPlaceholder(watch.primaryImage)
    ? watch.primaryImage
    : (cleanImages[0] || fallbackImg);
  const displayImg = isHovered && cleanImages[1] ? cleanImages[1] : mainImg;
  const hasVideo = Array.isArray(watch.videos) && watch.videos.length > 0;

  const handleAddToCart = () => {
    onAdd();
    setAdded(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex min-w-0 flex-col"
    >
      <div className={`relative mb-3.5 aspect-[295/360] overflow-hidden rounded-[12px] transition-all duration-300 ${styles.frame}`}>
        <button type="button" title={watch.nickname ? 'Tên gọi mô tả kiểu dáng, không xác nhận reference hay tính chính hãng' : undefined} className="block size-full focus-visible:outline-offset-[-4px]" onClick={onOpen}>
          <img
            src={displayImg}
            alt={watch.name}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              if (e.currentTarget.getAttribute('src') !== fallbackImg) e.currentTarget.src = fallbackImg;
            }}
          />
        </button>

        <div className="pointer-events-none absolute inset-x-2 top-2 flex flex-wrap items-start gap-1 [&>span]:max-w-full [&>span]:truncate">
          <span className="rounded bg-black/85 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {watch.factory || 'VS / CLEAN 1:1'}
          </span>
          {watch.dataSheet?.calibre && (
            <span className="rounded bg-emerald-900/90 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-200">
              CAL. {watch.dataSheet.calibre}
            </span>
          )}
          {watch.nickname && (
            <span
              className="rounded-[6px] bg-black/85 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-300"
            >
              &ldquo;{watch.nickname}&rdquo;
              <span className="sr-only">Tên gọi mô tả kiểu dáng, không xác nhận reference hay tính chính hãng.</span>
            </span>
          )}
          {hasVideo && (
            <span className="inline-flex items-center gap-1 rounded-md bg-black/80 px-2 py-0.5 text-[10px] font-medium text-white">
              <Play aria-hidden="true" className="size-2.5 fill-white" />
              Video
            </span>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-1 flex justify-center gap-0.5 transition-opacity sm:bottom-3 sm:gap-2 [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100">
          <button
            type="button"
            onClick={onPreview}
            aria-label={`Quick view ${watch.name}`}
            title="Quick View & Calibre Specs (Xem)"
            className={`${OVERLAY_BUTTON} bg-white text-black hover:bg-neutral-100`}
          >
            <Eye aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onContact}
            disabled={soldOut}
            aria-label={`Order ${watch.name} via WhatsApp`}
            title="Order via WhatsApp with Sale (Chốt đơn)"
            className={`${OVERLAY_BUTTON} bg-[#25D366] text-white enabled:hover:bg-[#20ba59]`}
          >
            <WhatsAppIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={soldOut}
            aria-label={`Add ${watch.name} to cart`}
            title="Add to Cart"
            className={`${OVERLAY_BUTTON} bg-[#008A38] text-white hover:bg-[#00742f]`}
          >
            {added ? <Check aria-hidden="true" className="h-4 w-4" /> : <ShoppingBag aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="mb-2 flex items-center justify-between gap-2">
        <span className={`inline-flex items-center rounded-[8px] px-2 py-0.5 text-[11px] font-medium tracking-wide text-white ${styles.brand}`}>
          {watch.brand || 'Collector Edition'}
        </span>
        <span className={`max-w-[120px] truncate text-[11px] font-normal ${styles.code}`}>
          {watch.modelCode || watch.spu || watch.product_id}
        </span>
      </div>

      <h3
        title={watch.name}
        className={`mb-2 line-clamp-2 min-h-[48px] text-[15px] font-normal leading-6 transition-colors group-hover:text-[#A88236] sm:text-[16px] ${styles.title}`}
      >
        <button type="button" className="text-left [overflow-wrap:anywhere]" onClick={onOpen}>{watch.name}</button>
      </h3>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <ContactPriceButton
          onClick={onContact}
          disabled={soldOut}
          aria-label={`Giá: Liên hệ về ${watch.name}`}
          className="w-full sm:w-fit"
        />
        <span className={`text-[10px] font-medium ${styles.note}`}>{soldOut ? 'Sold Out' : '1:1 CLONE'}</span>
      </div>
    </div>
  );
}
