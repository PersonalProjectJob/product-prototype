import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'name-asc', label: 'Alphabetical: A-Z' },
  { value: 'featured', label: 'Featured' }
];

const LAST_OPTION = SORT_OPTIONS.length - 1;
const SYSTEM_HIGHLIGHT = 'forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]';

export default function CatalogSort({ value, onChange }) {
  const id = useId();
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [openAbove, setOpenAbove] = useState(false);

  const isOpen = activeIndex !== null;
  const selectedIndex = SORT_OPTIONS.findIndex((option) => option.value === value);
  const selectedOption = SORT_OPTIONS[selectedIndex] ?? SORT_OPTIONS[LAST_OPTION];

  useEffect(() => {
    if (!isOpen) return;

    listRef.current.focus({ preventScroll: true });
    const dismissOnOutsidePress = (event) => {
      if (!rootRef.current?.contains(event.target)) setActiveIndex(null);
    };
    document.addEventListener('pointerdown', dismissOnOutsidePress);
    return () => document.removeEventListener('pointerdown', dismissOnOutsidePress);
  }, [isOpen]);

  function openOptions() {
    const button = buttonRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - button.bottom;
    const rowHeight = window.matchMedia('(pointer: coarse)').matches ? 44 : 32;
    setOpenAbove(spaceBelow < rowHeight * SORT_OPTIONS.length + 12 && button.top > spaceBelow);
    setActiveIndex(selectedIndex < 0 ? LAST_OPTION : selectedIndex);
  }

  function closeAndFocusTrigger() {
    setActiveIndex(null);
    buttonRef.current.focus({ preventScroll: true });
  }

  function selectOption(index) {
    onChange(SORT_OPTIONS[index].value);
    closeAndFocusTrigger();
  }

  function handleListKeyDown(event) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex(Math.min(activeIndex + 1, LAST_OPTION));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex(Math.max(activeIndex - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(LAST_OPTION);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectOption(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        closeAndFocusTrigger();
        break;
    }
  }

  return (
    <div
      ref={rootRef}
      className="ml-auto flex items-center gap-3"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(null);
      }}
    >
      <span id={`${id}-label`} className="whitespace-nowrap text-base text-[#0D0D0D]">Sort by:</span>
      <div className="relative w-[168px]">
        <button
          ref={buttonRef}
          type="button"
          aria-labelledby={`${id}-label ${id}-value`}
          aria-expanded={isOpen}
          aria-controls={`${id}-options`}
          aria-haspopup="listbox"
          className="flex min-h-10 w-full items-center justify-between gap-2 rounded-lg bg-neutral-800 px-4 text-left text-sm font-semibold text-white transition-colors hover:bg-[#333] focus-visible:bg-neutral-600 focus-visible:[outline:none] aria-expanded:bg-[#333] forced-colors:focus-visible:[forced-color-adjust:none] forced-colors:focus-visible:!bg-[Highlight] forced-colors:focus-visible:!text-[HighlightText] [@media(pointer:coarse)]:min-h-11"
          onFocus={() => {
            if (isOpen) setActiveIndex(null);
          }}
          onMouseDown={(event) => {
            if (isOpen) event.preventDefault();
          }}
          onClick={() => isOpen ? setActiveIndex(null) : openOptions()}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              openOptions();
            }
          }}
        >
          <span id={`${id}-value`}>{selectedOption.label}</span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <ul
          ref={listRef}
          id={`${id}-options`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          aria-activedescendant={isOpen ? `${id}-option-${activeIndex}` : undefined}
          hidden={!isOpen}
          tabIndex={-1}
          className={`absolute inset-x-0 z-30 rounded-lg bg-neutral-800 p-1 text-sm text-white shadow-lg focus:[outline:none] ${openAbove ? 'bottom-full mb-1' : 'top-full mt-1'}`}
          onKeyDown={handleListKeyDown}
          onMouseDown={(event) => event.preventDefault()}
        >
          {SORT_OPTIONS.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option.value === value}
              className={`flex min-h-8 cursor-pointer items-center rounded-md px-3 [@media(pointer:coarse)]:min-h-11 ${
                index === activeIndex ? `bg-neutral-600 ${SYSTEM_HIGHLIGHT}` :
                  option.value === value ? 'bg-neutral-700 font-semibold' : 'hover:bg-neutral-700'
              }`}
              onPointerMove={(event) => {
                if (event.pointerType === 'mouse') setActiveIndex(index);
              }}
              onClick={() => selectOption(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
