import React, { useState } from 'react';
import { X } from 'lucide-react';
import NavbarSearch from '../NavbarSearch';
import StorefrontAction, { ContactPriceButton, WhatsAppAction } from './StorefrontAction';
import StorefrontDialog from './StorefrontDialog';

const COLORS = [
  ['Surface', '--sf-surface'],
  ['Text', '--sf-text'],
  ['Text muted', '--sf-text-muted'],
  ['Action', '--sf-action'],
  ['Action hover', '--sf-action-hover'],
  ['Selection', '--sf-selection'],
  ['Keyboard focus', '--sf-focus'],
  ['Gold', '--sf-gold-500']
];

const SPACING = [2, 3, 4, 5, 6, 8];
const SAMPLE_WATCHES = [
  { id: 'aqua-terra', name: 'Omega Aqua Terra 150M' },
  { id: 'daytona', name: 'Rolex Cosmograph Daytona' },
  { id: 'ingenieur', name: 'IWC Ingenieur Automatic 40' }
];

export default function StorefrontDesignSystem() {
  const [overlay, setOverlay] = useState(null);
  const [query, setQuery] = useState('');
  const isDrawer = overlay === 'drawer';
  const close = () => setOverlay(null);

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-4 py-10 text-[var(--sf-text)] sm:px-8">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Watch Web Design System</h1>

      <section aria-labelledby="palette" className="space-y-4">
        <h2 id="palette" className="text-[length:var(--sf-text-title)] font-semibold">Color</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COLORS.map(([label, token]) => (
            <li key={token} className="overflow-hidden rounded-[var(--sf-radius-md)] border border-[var(--sf-line)]">
              <div className="h-16" style={{ backgroundColor: `var(${token})` }} />
              <div className="px-3 py-2">
                <div className="font-semibold">{label}</div>
                <code className="text-xs text-[var(--sf-text-muted)]">{token}</code>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-and-spacing" className="space-y-4">
        <h2 id="type-and-spacing" className="text-[length:var(--sf-text-title)] font-semibold">Typography and spacing</h2>
        <p className="text-[length:var(--sf-text-body)]">DM Sans for body and controls. This is the 16 px body style.</p>
        <p className="text-[length:var(--sf-text-label)] font-semibold">14 px control label</p>
        <ul className="flex flex-wrap items-end gap-4">
          {SPACING.map((step) => (
            <li key={step} className="flex flex-col gap-2 text-xs">
              <span className="block bg-[var(--sf-selection)]" style={{ width: `var(--sf-space-${step})`, height: `var(--sf-space-${step})` }} />
              {step * 4} px
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="controls" className="space-y-4">
        <h2 id="controls" className="text-[length:var(--sf-text-title)] font-semibold">Controls</h2>
        <div className="flex flex-wrap items-center gap-3">
          <ContactPriceButton />
          <WhatsAppAction appearance="bannerLight" className="border border-[var(--sf-line)]">Contact us via WhatsApp</WhatsAppAction>
          <StorefrontAction appearance="ink" onClick={() => setOverlay('drawer')}>Open drawer</StorefrontAction>
          <StorefrontAction appearance="gold" onClick={() => setOverlay('dialog')}>Open dialog</StorefrontAction>
          <StorefrontAction disabled>Unavailable</StorefrontAction>
        </div>
        <div className="max-w-sm">
          <NavbarSearch query={query} products={SAMPLE_WATCHES} onChange={setQuery} onSubmit={setQuery} onSelect={(watch) => setQuery(watch.name)} onSearch={() => {}} />
        </div>
      </section>

      {overlay && (
        <StorefrontDialog
          labelledBy="sample-title"
          onDismiss={close}
          className={`backdrop:bg-black/60 ${isDrawer ? 'justify-end' : 'items-center justify-center p-4'}`}
        >
          <div className={`w-[calc(100%-1rem)] max-w-md bg-[var(--sf-dialog-surface)] p-[var(--sf-dialog-padding)] ${isDrawer ? 'h-full' : 'rounded-[var(--sf-dialog-radius)]'}`}>
            <div className="flex items-center justify-between gap-3">
              <h2 id="sample-title" className="text-lg font-semibold">{isDrawer ? 'Drawer' : 'Dialog'}</h2>
              <button type="button" data-dialog-close="" onClick={close} aria-label="Close preview" className="grid min-h-11 min-w-11 place-items-center rounded-full hover:bg-[var(--sf-search-focus)]">
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </StorefrontDialog>
      )}
    </main>
  );
}
