import React, { useState } from 'react';

import { CircleCheck, HelpCircle, MapPinned, Minus, Package, Plus, Share, ShoppingBag, Video } from 'lucide-react';

import { useStore } from '../../context/StoreContext';
import StorefrontAction from '../common/StorefrontAction';
import WhatsAppIcon from '../common/WhatsAppIcon';
import ProductGallery from './ProductGallery';
import ProductSpecifications from './ProductSpecifications';
import QuantityStepper from './QuantityStepper';
import VariantSelector from './VariantSelector';

function InformationRow({ title, children, expanded = false }) {
  return (
    <details name="product-information" open={expanded} className="group border-b border-black/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <Plus aria-hidden="true" className="size-5 group-open:hidden" />
        <Minus aria-hidden="true" className="hidden size-5 group-open:block" />
      </summary>
      <div className="space-y-6 pb-6 leading-6">{children}</div>
    </details>
  );
}

function ProductInformation({ product }) {
  return (
    <div className="mt-6">
      <InformationRow title="Product Description" expanded>
        <p>
          The <strong>{product.name}</strong> is a masterclass in refined luxury and precision engineering, faithfully recreating one of {product.brand}’s most iconic models. This 1:1 super clone is crafted for discerning individuals who seek the timeless elegance of a classic Swiss timepiece without compromising on performance or style.
        </p>
        <p>
          At the heart of this timepiece lies the <strong>{product.movement || product.dataSheet?.calibre || 'Swiss automatic movement'}</strong>, renowned for its exceptional accuracy and durability with a 55–60 hour power reserve. The sweep motion second hand delivers continuous, silent rotation typical of genuine high-end horology.
        </p>
        {product.rawDescriptionHtml && (
          <div className="pt-2 border-t border-gray-200/60">
            <a
              href="#full-editorial-specs"
              className="text-xs font-bold text-[#008A38] hover:underline inline-flex items-center gap-1"
            >
              <span>View Full Technical Teardown &amp; Specs Below</span>
              <span>&darr;</span>
            </a>
          </div>
        )}
      </InformationRow>
      <InformationRow title="Fast Worldwide Shipping">
        <p>
          All timepieces undergo a strict 24-point Quality Control (QC) inspection. Prior to dispatch, our master watchmakers record a personalized <strong>4K high-definition video</strong> and <strong>Timegrapher rate test</strong> sent directly to your WhatsApp.
        </p>
        <p>
          Express insured delivery takes <strong>3 to 7 business days worldwide</strong> via DHL Express / FedEx Priority with end-to-end discreet tracking.
        </p>
      </InformationRow>
      <InformationRow title="2 Years Warranty">
        <p>
          Every timepiece comes backed by our comprehensive <strong>2-Year International Warranty</strong> covering mechanical movement defects, timing regulation, and waterproof seal integrity.
        </p>
        <p>
          We provide a <strong>14-day 1:1 replacement or money-back guarantee</strong> if the item does not match our pre-dispatch 4K QC video.
        </p>
      </InformationRow>
    </div>
  );
}

function SupportAction({ icon: Icon, children, ...props }) {
  return (
    <button
      type="button"
      className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-lg bg-[var(--sf-neutral-200)] p-2 hover:bg-neutral-300 sm:px-4"
      {...props}
    >
      <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
      {children}
    </button>
  );
}

function ProductSupport({ onContact }) {
  const [showBoutique, setShowBoutique] = useState(false);
  const [shareStatus, setShareStatus] = useState('');

  async function shareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus('Link copied');
    } catch {
      setShareStatus('Copy the product link from your browser address bar.');
    }
  }

  return (
    <div className="mt-4">
      <div className="grid grid-cols-3 gap-2 text-xs sm:flex sm:text-sm">
        <SupportAction icon={MapPinned} aria-expanded={showBoutique} onClick={() => setShowBoutique(value => !value)}>
          Find in boutique
        </SupportAction>
        <SupportAction icon={HelpCircle} onClick={onContact}>Contact support</SupportAction>
        <SupportAction icon={Share} onClick={shareLink}>Share Product Link</SupportAction>
      </div>
      {showBoutique && <p className="mt-3 text-sm">Ben Thanh Luxury Concierge Lounge, District 1, Ho Chi Minh City.</p>}
      <p role="status" className="text-sm empty:hidden">{shareStatus}</p>
    </div>
  );
}

export default function ProductOverview({ product, variants, selectedIndex, onSelect }) {
  const { navigateToBrands, addToCart, sendQuickProductToWhatsApp } = useStore();
  const [quantity, setQuantity] = useState(1);
  const current = variants[selectedIndex];
  const soldOut = product.stock === 'OUT_OF_STOCK';
  const sheet = product.dataSheet || {};

  return (
    <section aria-labelledby="product-title" className="bg-[var(--sf-neutral-100)] px-4 py-6 text-black sm:px-8 lg:py-[60px]">
      <div className="mx-auto grid max-w-[630px] items-start gap-10 lg:max-w-[1240px] lg:grid-cols-[minmax(0,15fr)_minmax(0,13fr)] lg:gap-16">
        <ProductGallery product={product} />
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <button type="button" className="relative rounded-md bg-black px-2.5 py-1 text-xs text-white after:absolute after:-inset-y-2.5 after:inset-x-0 hover:bg-neutral-700"
              onClick={() => navigateToBrands(product.brand)}>
              {product.brand}
            </button>
            <span>{sheet.modelReference || product.modelCode || product.spu}</span>
          </div>
          <h1 id="product-title" className="mt-4 font-heading text-[clamp(1.625rem,8vw,2rem)] font-medium leading-tight tracking-tight lg:text-[40px]">
            {product.name}
          </h1>
          {product.nickname && (
            <p className="mt-2 text-sm text-[var(--sf-text-muted)]">
              <strong>{product.nickname}</strong> · Descriptive nickname only. It does not confirm the reference or authenticity.
            </p>
          )}
          <p className="mt-2 text-base lg:text-xl">{sheet.caseDimensions || [product.caseSize, product.material].filter(Boolean).join(', ')}</p>

          <div className="mt-6">
            <VariantSelector variants={variants} selectedIndex={selectedIndex} onSelect={onSelect} />
          </div>

          <div className="mt-12 grid grid-cols-[min(42%,146px)_1fr] items-start gap-2">
            <QuantityStepper value={quantity} onChange={setQuantity} disabled={soldOut} />
            <div className="text-center">
              <StorefrontAction appearance="ink" disabled={soldOut} className="w-full rounded-xl bg-neutral-900"
                onClick={() => addToCart(product, quantity, { name: current.name, price: current.price })}>
                {soldOut ? 'Sold Out' : 'Add to Cart'}
                <ShoppingBag size={17} />
              </StorefrontAction>
              {!soldOut && <p className="mt-1 text-[11px] leading-4 text-[var(--sf-text-muted)]">You will complete the delivery form before purchase</p>}
            </div>
          </div>
          <StorefrontAction disabled={soldOut} className="mt-3 min-h-12 w-full rounded-xl bg-[var(--sf-green-600)]"
            onClick={() => sendQuickProductToWhatsApp(product, current.name, current.price, quantity)}>
            Order via WhatsApp
            <WhatsAppIcon className="size-5" />
          </StorefrontAction>
          <ul className="mt-2 flex justify-between gap-2 text-[11px] leading-4 sm:justify-start sm:gap-5 [&>li]:flex [&>li]:items-center [&>li]:gap-1 [&_svg]:shrink-0">
            <li><Package size={18} strokeWidth={1.5} /> Orders over $500 ship free</li>
            <li><CircleCheck size={18} strokeWidth={1.5} /> Warranty 2 years</li>
            <li><Video size={18} strokeWidth={1.5} /> 4K QC video included</li>
          </ul>

          <div className="mt-10">
            <ProductSpecifications product={product} />
          </div>
          <ProductSupport onContact={() => sendQuickProductToWhatsApp(product, 'VIP Consultation', current.price)} />
          <ProductInformation product={product} />
        </div>
      </div>
    </section>
  );
}
