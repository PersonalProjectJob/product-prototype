import React, { useEffect, useState } from 'react';
import { getProductVariants } from '../../utils/productVariants';
import BrandSelection from '../brand/BrandSelection';
import { Copy, Watch, X } from 'lucide-react';
import NavbarSearch from '../NavbarSearch';
import { ProductCardView } from '../ProductCard';
import ProductGallery from '../product/ProductGallery';
import ProductSpecifications, { ProductDataSheet } from '../product/ProductSpecifications';
import QuantityStepper from '../product/QuantityStepper';
import VariantSelector from '../product/VariantSelector';
import FaqSection from './FaqSection';
import StorefrontAction, { ContactPriceButton, WhatsAppAction } from './StorefrontAction';
import StorefrontDialog from './StorefrontDialog';

const PALETTE = [
  '--sf-white', '--sf-neutral-50', '--sf-neutral-100', '--sf-neutral-200', '--sf-neutral-600',
  '--sf-ink-900', '--sf-ink-800', '--sf-green-50', '--sf-green-100', '--sf-green-600',
  '--sf-green-700', '--sf-green-800', '--sf-gold-400', '--sf-gold-500'
];

const ROLES = [
  '--sf-surface', '--sf-text', '--sf-text-muted', '--sf-line', '--sf-action', '--sf-action-hover',
  '--sf-on-action', '--sf-selection', '--sf-focus', '--sf-focus-text', '--sf-search-surface',
  '--sf-search-focus', '--sf-dialog-surface'
];

const TYPE_STEPS = [
  ['--sf-text-title', 'Title', 'font-semibold'],
  ['--sf-text-body', 'Body', 'font-normal'],
  ['--sf-text-label', 'Label', 'font-semibold']
];

const SPACING = [2, 3, 4, 5, 6, 8];
const RADII = ['sm', 'md', 'lg', 'full'];
const SHADOWS = [
  ['shadow-sm', 'Cards at rest, thumbnails'],
  ['shadow-md', 'Floating icon buttons'],
  ['shadow-lg', 'Card hover'],
  ['shadow-2xl', 'Quick View dialog']
];
const DURATIONS = [
  ['var(--sf-duration-fast)', '--sf-duration-fast (150 ms, 0 ms with reduced motion)'],
  ['300ms', 'duration-300 · card transitions (Tailwind utility)'],
  ['500ms', 'duration-500 · card image zoom (Tailwind utility)']
];

const BUTTON_APPEARANCES = ['green', 'bannerLight', 'bannerGreen', 'gold', 'ink'];

const SAMPLE_WATCHES = [
  { id: 'aqua-terra', name: 'Omega Aqua Terra 150M' },
  { id: 'daytona', name: 'Rolex Cosmograph Daytona' },
  { id: 'ingenieur', name: 'IWC Ingenieur Automatic 40' }
];

const SAMPLE_PRODUCT = {
  id: 'ds-daytona',
  product_id: 'DS-001',
  name: 'Rolex Cosmograph Daytona',
  brand: 'Rolex',
  modelCode: 'M116500LN',
  factory: 'Clean Factory',
  dial: 'Black',
  stock: 'IN_STOCK',
  caseSize: '40 mm',
  material: 'Oystersteel',
  movement: 'Clone Calibre 4130',
  images: [
    '/figma-assets/watches/watch-13.png',
    '/figma-assets/watches/watch-16.png',
    '/figma-assets/watches/watch-14.png'
  ],
  primaryImage: '/figma-assets/watches/watch-13.png',
  dataSheet: {
    calibre: '4130', bracelet: 'Oyster', caseDimensions: '40 mm', powerReserve: '72 h',
    bezel: 'Ceramic', crystal: 'Sapphire', crown: 'Screw-down', waterResistance: '100 m',
    frequency: '28,800 vph', caseBack: 'Solid',
  },
  videos: []
};

const SAMPLE_DARK_PRODUCT = {
  id: 'ds-speedmaster',
  product_id: 'DS-002',
  name: 'Omega Speedmaster Moonwatch',
  brand: 'Omega',
  modelCode: '310.30.42',
  factory: 'VS Factory',
  stock: 'IN_STOCK',
  images: ['/figma-assets/watches/watch-5.png'],
  primaryImage: '/figma-assets/watches/watch-5.png'
};

const SAMPLE_VARIANTS = getProductVariants(SAMPLE_PRODUCT);

const SAMPLE_FAQS = [
  { q: 'How long does shipping take?', a: 'Standard priority shipping takes 3 to 7 business days worldwide.' },
  { q: 'Does my piece come in any packaging?', a: 'Yes. Every timepiece arrives in a shockproof travel vault box with warranty card.' },
  { q: 'What payment methods do you accept?', a: 'Bank transfer, cryptocurrency, and credit cards via secure escrow on WhatsApp.' }
];

const GROUPS = [
  ['Foundations', ['color-tokens', 'Color'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['radius', 'Radius'], ['shadow', 'Shadow'], ['motion', 'Motion']],
  ['Controls', ['buttons', 'Buttons'], ['search', 'Search'], ['brand-selection', 'Brand selection'], ['variant-selector', 'Variant selector'], ['quantity-stepper', 'Quantity']],
  ['Storefront', ['product-gallery', 'Gallery'], ['product-card', 'Product card'], ['faq-section', 'FAQ'], ['product-specifications', 'Specifications'], ['dialog-drawer', 'Dialog & drawer']]
];
const SECTIONS = GROUPS.flatMap(group => group.slice(1));

function Contents() {
  const [active, setActive] = useState(SECTIONS[0][0]);
  useEffect(() => {
    const headings = SECTIONS.map(([key]) => document.getElementById(key));
    function update() {
      const past = headings.filter(h => h.getBoundingClientRect().top <= 110);
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
      setActive((end ? headings.at(-1) : past.at(-1) || headings[0]).id);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <nav aria-label="Mục lục" className="sticky top-0 z-20 self-start border-b bg-white py-2 lg:top-5 lg:max-h-[94dvh] lg:overflow-y-auto lg:border-0 lg:py-0">
      <select aria-label="Chuyển đến mục" value={active} className="min-h-11 w-full rounded-lg bg-neutral-100 px-3 font-medium lg:hidden"
        onChange={e => { window.location.hash = e.target.value; }}>
        {GROUPS.map(([group, ...links]) => (
          <optgroup key={group} label={group}>
            {links.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </optgroup>
        ))}
      </select>
      <div className="hidden space-y-5 pr-3 lg:block">
        {GROUPS.map(([group, ...links]) => (
          <div key={group}>
            <p className="mb-2 pl-3 text-[11px] font-bold uppercase tracking-[.16em] text-neutral-500">{group}</p>
            {links.map(([id, name]) => (
              <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                className="block rounded-lg px-3 py-1.5 text-sm hover:bg-neutral-100 aria-[current]:bg-[var(--sf-selection)] aria-[current]:font-bold aria-[current]:text-[var(--sf-action)]">
                {name}
              </a>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}

function Section({ id, children }) {
  const index = SECTIONS.findIndex(([key]) => key === id);
  return (
    <section aria-labelledby={id} className="space-y-5 border-b border-[var(--sf-line)] pb-10 last:border-none">
      <h2 id={id} className="flex scroll-mt-20 items-center gap-4 font-heading text-3xl font-medium tracking-tight lg:scroll-mt-6">
        <span aria-hidden="true" className="font-mono text-xs font-medium text-[var(--sf-action)]">{String(index + 1).padStart(2, '0')}</span>
        {SECTIONS[index][1]}
      </h2>
      {children}
    </section>
  );
}

function useTokenValue(token) {
  const [value, setValue] = useState('');
  useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(token).trim());
  }, [token]);
  return value;
}

function Dimension({ token }) {
  const value = useTokenValue(token);
  const pixels = value.endsWith('rem') ? parseFloat(value) * parseFloat(getComputedStyle(document.documentElement).fontSize) : parseFloat(value);
  return value && <span>{pixels} px</span>;
}

function Swatch({ token }) {
  const value = useTokenValue(token);
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 1700);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Đã sao chép');
    } catch {
      setStatus('Chọn mã để sao chép');
    }
  }
  return (
    <li className="min-w-0 overflow-hidden rounded-[var(--sf-radius-md)] border border-[var(--sf-line)]">
      <button type="button" onClick={copy} title={'Sao chép ' + value} aria-label={'Sao chép mã màu ' + token}
        className="group flex h-20 w-full justify-end border-b border-black/5 p-2 focus-visible:outline-offset-[-3px]" style={{ backgroundColor: 'var(' + token + ')' }}>
        <Copy className="size-7 rounded-full bg-white p-1.5 text-black opacity-0 shadow-sm group-hover:opacity-100 group-focus-visible:opacity-100" />
      </button>
      <div className="px-3 py-2.5">
        <code className="block text-xs font-medium [overflow-wrap:anywhere]">{token}</code>
        <code className="mt-1 block select-all text-xs uppercase text-[var(--sf-text-muted)]">{value}</code>
        {status && <span role="status" className="text-xs text-[var(--sf-action)]">{status}</span>}
      </div>
    </li>
  );
}

function SwatchGrid({ tokens }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {tokens.map(token => <Swatch key={token} token={token} />)}
    </ul>
  );
}

function Specimen({ label, children }) {
  return (
    <div className="min-w-0 space-y-2">
      <p className="text-xs font-semibold text-[var(--sf-text-muted)]">{label}</p>
      {children}
    </div>
  );
}

function MotionDemo() {
  const [moved, setMoved] = useState(false);
  return (
    <div className="space-y-3">
      <ul className="space-y-1 text-sm">
        {DURATIONS.map(([, label]) => <li key={label}><code>{label}</code></li>)}
      </ul>
      <StorefrontAction appearance="ink" aria-pressed={moved} onClick={() => setMoved(value => !value)}>
        Thử chuyển động
      </StorefrontAction>
      <div className="h-3 w-full max-w-sm rounded-full bg-[var(--sf-neutral-200)]">
        <div
          className="h-3 rounded-full bg-[var(--sf-action)]"
          style={{ width: moved ? '100%' : '20%', transition: 'width var(--sf-duration-fast)' }}
        />
      </div>
    </div>
  );
}

function VariantSpecimen() {
  const [selected, setSelected] = useState(0);
  return <VariantSelector variants={SAMPLE_VARIANTS} selectedIndex={selected} onSelect={setSelected} />;
}

function QuantitySpecimens() {
  const [inBag, setInBag] = useState(1);
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="flex flex-wrap items-start gap-6">
      <Specimen label="Trang sản phẩm và Quick View · tối thiểu 1">
        <div className="w-36"><QuantityStepper value={quantity} onChange={setQuantity} /></div>
      </Specimen>
      <Specimen label="Giỏ hàng · giảm về 0 để xóa">
        {inBag ? (
          <div className="w-36"><QuantityStepper value={inBag} onChange={setInBag} min={0} /></div>
        ) : <StorefrontAction onClick={() => setInBag(1)}>Thêm lại</StorefrontAction>}
      </Specimen>
      <Specimen label="Hết hàng · vô hiệu hóa">
        <div className="w-36"><QuantityStepper value={2} onChange={() => {}} disabled /></div>
      </Specimen>
    </div>
  );
}

function ButtonSpecimens({ onOpen }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {BUTTON_APPEARANCES.map(appearance => (
          <div key={appearance} className="space-y-2 rounded-[var(--sf-radius-md)] border border-[var(--sf-line)] p-3">
            <code className="text-xs font-semibold">appearance="{appearance}"</code>
            <div className="flex flex-wrap items-center gap-2">
              <StorefrontAction appearance={appearance}>Default</StorefrontAction>
              <StorefrontAction appearance={appearance} style={{ backgroundColor: 'var(--action-hover)' }}>Hover</StorefrontAction>
              <StorefrontAction
                appearance={appearance}
                style={{ backgroundColor: 'var(--action-focus)', color: 'var(--action-focus-text)' }}
              >
                Focus
              </StorefrontAction>
              <StorefrontAction appearance={appearance} disabled>Disabled</StorefrontAction>
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-[var(--sf-text-muted)]">
        Các nút Hover và Focus minh họa trạng thái tương ứng. Nhấn Tab để kiểm tra focus trên nút Default.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <ContactPriceButton />
        <WhatsAppAction appearance="bannerLight" className="border border-[var(--sf-line)]">Contact us via WhatsApp</WhatsAppAction>
        <StorefrontAction appearance="ink" onClick={() => onOpen('drawer')}>Open drawer</StorefrontAction>
        <StorefrontAction appearance="gold" onClick={() => onOpen('dialog')}>Open dialog</StorefrontAction>
      </div>
    </div>
  );
}

export default function StorefrontDesignSystem() {
  const [overlay, setOverlay] = useState(null);
  const [query, setQuery] = useState('');
  const [lastAction, setLastAction] = useState('');
  const [brand, setBrand] = useState('Rolex');
  const isDrawer = overlay === 'drawer';
  const close = () => setOverlay(null);
  const cardActions = {
    onOpen: () => setLastAction('Mở trang sản phẩm'),
    onPreview: () => setLastAction('Xem nhanh'),
    onAdd: () => setLastAction('Thêm vào giỏ hàng'),
    onContact: () => setLastAction('Liên hệ qua WhatsApp')
  };

  return (
    <>
      <main className="mx-auto max-w-[1280px] px-4 pb-14 pt-4 text-[var(--sf-text)] sm:px-8 sm:pt-8">
        <header className="relative isolate overflow-hidden rounded-2xl bg-[var(--sf-ink-900)] text-white sm:rounded-[28px]">
          <img src="/figma-assets/watches/watch-0.png" alt="" className="absolute inset-y-0 right-0 -z-20 h-full w-[48%] object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--sf-ink-900)] from-40% via-[var(--sf-ink-900)] via-55% to-black/60 sm:to-transparent sm:to-80%" />
          <div className="px-6 py-9 sm:px-12 sm:py-14">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[var(--sf-gold-400)]"><Watch aria-hidden="true" size={18} /> Ben Thanh Watch</p>
            <h1 className="mt-7 font-heading text-[clamp(2.4rem,6.5vw,5.25rem)] font-medium leading-none tracking-[-.05em]">Design System</h1>
            <p className="mt-5 max-w-[29rem] text-sm leading-relaxed text-neutral-100 sm:w-1/2 sm:text-base">
              Thư viện giao diện cửa hàng. Thử các component đang dùng trên trang chủ, danh mục, trang sản phẩm và giỏ hàng.
            </p>
          </div>
        </header>
        <div className="grid gap-7 lg:mt-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          <Contents />
          <div className="min-w-0 space-y-10">

            <Section id="color-tokens">
              <p className="text-sm text-[var(--sf-text-muted)]">Bấm vào ô màu để sao chép mã HEX.</p>
              <h3 className="text-lg font-semibold">Palette</h3>
              <SwatchGrid tokens={PALETTE} />
              <h3 className="pt-3 text-lg font-semibold">Semantic roles</h3>
              <SwatchGrid tokens={ROLES} />
            </Section>

            <Section id="typography">
              <p className="font-heading text-4xl font-normal tracking-tight">Satoshi · Display</p>
              <p className="text-[length:var(--sf-text-body)]">DM Sans · Nội dung và nút bấm</p>
              <p className="font-mono text-sm">JetBrains Mono · 0123456789</p>
              <ul className="space-y-2">
                {TYPE_STEPS.map(([token, label, weight]) => (
                  <li key={token} className="flex flex-wrap items-baseline gap-3">
                    <span className={weight} style={{ fontSize: `var(${token})` }}>{label} · <Dimension token={token} /></span>
                    <code className="text-xs text-[var(--sf-text-muted)]">{token}</code>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="spacing">
              <ul className="flex flex-wrap items-end gap-4">
                {SPACING.map(step => (
                  <li key={step} className="flex flex-col gap-2 text-xs">
                    <span className="block bg-[var(--sf-selection)] outline outline-1 outline-[var(--sf-focus)]" style={{ width: `var(--sf-space-${step})`, height: `var(--sf-space-${step})` }} />
                    <code>--sf-space-{step}</code>
                    <Dimension token={`--sf-space-${step}`} />
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="radius">
              <ul className="flex flex-wrap gap-4">
                {RADII.map(name => (
                  <li key={name} className="flex flex-col items-start gap-2 text-xs">
                    <span className="block h-16 w-24 border border-[var(--sf-ink-800)] bg-[var(--sf-neutral-100)]" style={{ borderRadius: `var(--sf-radius-${name})` }} />
                    <code>--sf-radius-{name}</code>
                    <Dimension token={`--sf-radius-${name}`} />
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="shadow">
              <p className="text-sm text-[var(--sf-text-muted)]">
                Các mức bóng dùng trực tiếp từ Tailwind.
              </p>
              <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                {SHADOWS.map(([utility, usage]) => (
                  <li key={utility} className="space-y-2 text-xs">
                    <div className={`h-16 rounded-[var(--sf-radius-md)] bg-white ${utility}`} />
                    <code className="block font-semibold">{utility}</code>
                    {usage}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="motion">
              <MotionDemo />
            </Section>

            <Section id="buttons">
              <ButtonSpecimens onOpen={setOverlay} />
            </Section>

            <Section id="search">
              <p className="text-sm">Gõ Rolex, Omega hoặc IWC. Dùng phím mũi tên và Enter để chọn gợi ý.</p>
              <div className="max-w-sm">
                <NavbarSearch query={query} products={SAMPLE_WATCHES} onChange={setQuery} onSubmit={setQuery} onSelect={(watch) => setQuery(watch.name)} onSearch={() => {}} />
              </div>
            </Section>

            <Section id="brand-selection">
              <p className="text-sm">Nền trắng khi chưa chọn. Khi rê chuột, ô chuyển xám. Khi focus hoặc được chọn, ô giữ nền xám và có bóng nhẹ.</p>
              <BrandSelection selectedBrand={brand} onSelect={setBrand} />
              <p className="text-sm">Bộ lọc hiện tại · <output className="font-bold">{brand}</output></p>
            </Section>

            <Section id="variant-selector">
              <VariantSpecimen />
            </Section>

            <Section id="quantity-stepper">
              <QuantitySpecimens />
            </Section>

            <Section id="product-gallery">
              <p className="text-sm text-neutral-600">Ba mẫu Daytona minh họa cách chuyển ảnh ở trang chi tiết và Quick View.</p>
              <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
                <Specimen label='size="page"'><ProductGallery product={SAMPLE_PRODUCT} /></Specimen>
                <Specimen label='size="compact" (Quick View)'><ProductGallery product={SAMPLE_PRODUCT} size="compact" /></Specimen>
              </div>
            </Section>

            <Section id="product-card">
              <p className="text-sm text-neutral-600">Thao tác thử trên thẻ sẽ hiển thị tại đây. Bản mẫu không tạo đơn hoặc gửi tin nhắn.</p>
              <output className="block rounded-lg bg-[var(--sf-selection)] p-3 text-sm text-[var(--sf-action)]">{lastAction || "Chưa có thao tác"}</output>
              <div className="grid gap-6 sm:grid-cols-2">
                <Specimen label='tone="light"'>
                  <div className="max-w-[295px]"><ProductCardView watch={SAMPLE_PRODUCT} {...cardActions} /></div>
                </Specimen>
                <Specimen label='tone="dark"'>
                  <div className="max-w-[295px] rounded-[var(--sf-radius-lg)] bg-[#0C0C0C] p-4">
                    <ProductCardView watch={SAMPLE_DARK_PRODUCT} tone="dark" {...cardActions} />
                  </div>
                </Specimen>
              </div>
            </Section>

            <Section id="faq-section">
              <div className="rounded-[var(--sf-radius-lg)] border border-[var(--sf-line)]">
                <FaqSection
                  id="design-system-faq"
                  name="design-system-faq"
                  title="Questions About Your Choices"
                  description="Chọn một câu hỏi để mở câu trả lời và thu gọn câu hỏi trước."
                  items={SAMPLE_FAQS}
                />
              </div>
            </Section>

            <Section id="product-specifications">
              <p className="text-sm text-neutral-600">Dữ liệu minh họa. Dùng phím mũi tên để chuyển nhóm thông số.</p>
              <div className="grid gap-8 xl:grid-cols-2">
                <Specimen label="Trang chi tiết"><ProductSpecifications product={SAMPLE_PRODUCT} /></Specimen>
                <Specimen label="Quick View · Data Sheet"><ProductDataSheet product={SAMPLE_PRODUCT} /></Specimen>
              </div>
            </Section>

            <Section id="dialog-drawer">
              <div className="flex flex-wrap gap-3">
                <StorefrontAction appearance="ink" onClick={() => setOverlay('drawer')}>Open drawer</StorefrontAction>
                <StorefrontAction appearance="gold" onClick={() => setOverlay('dialog')}>Open dialog</StorefrontAction>
                <StorefrontAction disabled>Unavailable</StorefrontAction>
              </div>
            </Section>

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
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">Nhấn Esc, bấm vùng nền bên ngoài hoặc chọn nút đóng để quay lại trang.</p>
                  <StorefrontAction appearance="ink" className="mt-6 w-full" onClick={close}>Quay lại</StorefrontAction>
                </div>
              </StorefrontDialog>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
