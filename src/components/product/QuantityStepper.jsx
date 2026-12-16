import React from 'react';

import { Minus, Plus } from 'lucide-react';

export default function QuantityStepper({ value, onChange, min = 1, disabled = false }) {
  return (
    <div role="group" aria-label="Quantity" className="flex items-center justify-between rounded-xl border border-neutral-700">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || value === min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid size-11 place-items-center rounded-xl enabled:hover:bg-black/5 disabled:opacity-40"
      >
        <Minus aria-hidden="true" size={20} />
      </button>
      <output className="text-sm font-semibold tabular-nums">{value}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled}
        onClick={() => onChange(value + 1)}
        className="grid size-11 place-items-center rounded-xl enabled:hover:bg-black/5 disabled:opacity-40"
      >
        <Plus aria-hidden="true" size={20} />
      </button>
    </div>
  );
}
