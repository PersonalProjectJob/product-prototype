import React from 'react';

import { ChevronDown } from 'lucide-react';

// Shared FAQ block. Look follows the Figma-approved product detail FAQ.
// `title` may be a string or nodes (e.g. two block spans for a fixed line break).
export default function FaqSection({ id, title, description, items, name, defaultOpenIndex = 0 }) {
  return (
    <section aria-labelledby={`${id}-title`} className="px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold">Frequently Asked Questions</p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-heading text-4xl font-normal leading-tight tracking-tight text-black sm:text-5xl"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-sm leading-relaxed text-[var(--sf-text-muted)]">{description}</p>
          )}
        </div>

        <div className="min-w-0 space-y-4">
          {items.map((item, index) => (
            <details
              key={item.q}
              name={name}
              open={index === defaultOpenIndex}
              className="group rounded-2xl bg-[var(--sf-neutral-50)]"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-2xl p-4 text-lg font-semibold leading-snug text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-6 sm:text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-[var(--sf-text-muted)] sm:px-6 sm:pb-6">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
