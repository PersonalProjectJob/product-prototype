import React, { useEffect, useRef, useState } from 'react';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { getFigmaWatchThumbnail } from '../../context/StoreContext';

function ThumbnailStrip({ images, activeIndex, onSelect, onImageError, compact }) {
  const strip = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  useEffect(() => {
    const row = strip.current;
    const update = () => setCanScroll({
      left: row.scrollLeft > 1,
      right: row.scrollLeft + row.clientWidth < row.scrollWidth - 1,
    });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      row.removeEventListener('scroll', update);
    };
  }, [images.length]);

  useEffect(() => {
    const row = strip.current;
    const item = row.children[activeIndex];
    const start = item.offsetLeft;
    const end = start + item.offsetWidth;
    if (start < row.scrollLeft) row.scrollLeft = start;
    if (end > row.scrollLeft + row.clientWidth) row.scrollLeft = end - row.clientWidth;
  }, [activeIndex]);

  return (
    <div className={compact ? 'relative mt-2' : 'relative mt-2 lg:mt-4'}>
      <div ref={strip} className="relative flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((src, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={index === activeIndex}
            onClick={() => onSelect(index)}
            className={`${compact ? 'size-14' : 'size-20'} shrink-0 overflow-hidden rounded-lg border-2 border-transparent bg-neutral-200 hover:border-neutral-400 focus-visible:outline-offset-[-5px] aria-pressed:border-[var(--sf-green-600)]`}
          >
            <img src={src} alt="" loading="lazy" onError={onImageError} className="size-full object-cover" />
          </button>
        ))}
      </div>
      {canScroll.left && (
        <button
          type="button"
          aria-label="Previous thumbnails"
          onClick={() => strip.current.scrollBy({ left: -strip.current.clientWidth })}
          className="absolute left-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center"
        >
          <ChevronLeft className="size-8 rounded-full bg-white/90 p-1.5 shadow-sm hover:bg-white" />
        </button>
      )}
      {canScroll.right && (
        <button
          type="button"
          aria-label="Next thumbnails"
          onClick={() => strip.current.scrollBy({ left: strip.current.clientWidth })}
          className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center"
        >
          <ChevronRight className="size-8 rounded-full bg-white/90 p-1.5 shadow-sm hover:bg-white" />
        </button>
      )}
    </div>
  );
}

export default function ProductGallery({ product, size = 'page' }) {
  const compact = size === 'compact';
  const [activeIndex, setActiveIndex] = useState(0);
  const fallback = getFigmaWatchThumbnail(product);
  // StoreContext normalizes the photo order and keeps video posters separate.
  const images = product.images?.length ? product.images : [product.primaryImage || fallback];
  const multiple = images.length > 1;

  function handleImageError(event) {
    const image = event.currentTarget;
    if (image.getAttribute('src') !== fallback) image.src = fallback;
  }

  function changePhoto(delta) {
    setActiveIndex(index => (index + delta + images.length) % images.length);
  }

  return (
    <section aria-label="Product gallery" className="min-w-0">
      <div className={`relative overflow-hidden rounded-xl bg-white ${compact ? 'aspect-square' : 'aspect-[63/68]'}`}>
        <img
          key={images[activeIndex]}
          src={images[activeIndex]}
          alt={`${product.name}, photo ${activeIndex + 1} of ${images.length}`}
          onError={handleImageError}
          className="size-full object-cover"
        />
        {product.stock === 'OUT_OF_STOCK' && (
          <span className="absolute left-4 top-4 rounded-md bg-black px-3 py-1 text-sm text-white">Sold Out</span>
        )}
        {multiple && (
          <div className={`absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between ${compact ? '' : 'lg:inset-x-8'}`}>
            <button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)}
              className={`grid size-11 place-items-center rounded-full bg-white/90 transition-colors hover:bg-white ${compact ? '' : 'lg:size-14'}`}>
              <ChevronLeft />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => changePhoto(1)}
              className={`grid size-11 place-items-center rounded-full bg-white/90 transition-colors hover:bg-white ${compact ? '' : 'lg:size-14'}`}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      {multiple && (
        <ThumbnailStrip images={images} activeIndex={activeIndex} onSelect={setActiveIndex} onImageError={handleImageError} compact={compact} />
      )}
      {!compact && product.videos?.map(video => (
        <video key={video.video_id || video.src} controls preload="metadata" poster={video.posterUrl}
          src={video.url} className="mt-4 max-h-96 w-full rounded-xl bg-black" />
      ))}
      {!compact && !product.videos?.length && (product.qcVideoUrl || product.qcVideoVimeoId) && (
        <a href={product.qcVideoUrl || `https://vimeo.com/${product.qcVideoVimeoId}`} target="_blank"
          rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm underline">
          View inspection video
        </a>
      )}
    </section>
  );
}
