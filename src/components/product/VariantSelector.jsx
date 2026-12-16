import React from 'react';

export default function VariantSelector({
  variants,
  selectedIndex,
  onSelect,
  legend = 'Select Quality Grade / Movement Edition:',
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-medium">{legend}</legend>
      <div className="mt-2 inline-flex max-w-full rounded-lg bg-[var(--sf-neutral-200)] p-1">
        {variants.map((variant, index) => (
          <button
            key={variant.label}
            type="button"
            aria-pressed={selectedIndex === index}
            onClick={() => onSelect(index)}
            className="min-h-11 rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-black/5 aria-pressed:bg-neutral-900 aria-pressed:text-white min-[360px]:px-4 sm:px-5"
          >
            {variant.label}
          </button>
        ))}
      </div>
      <p className="mt-1 min-h-4 text-xs text-[var(--sf-text-muted)]" aria-live="polite">
        {variants[selectedIndex]?.desc}
      </p>
    </fieldset>
  );
}
