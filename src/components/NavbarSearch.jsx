import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { matchesCatalogSearch } from '../utils/catalogSearch';

const MAX_SUGGESTIONS = 8;
const SEARCH_ACTION = 'grid h-11 w-11 shrink-0 place-items-center rounded-full text-neutral-600 hover:bg-neutral-200 focus-visible:bg-neutral-200 focus-visible:text-neutral-950 focus-visible:[outline:none] forced-colors:focus-visible:[outline:2px_solid_Highlight]';

export default function NavbarSearch({
  query, products, onChange, onSubmit, onSelect, onSearch, className = '', dropdownClassName = ''
}) {
  const listId = useId();
  const formRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [maxHeight, setMaxHeight] = useState(320);

  const normalizedQuery = query.trim().toLowerCase();
  const suggestions = [];
  if (open && normalizedQuery) {
    for (const product of products) {
      if (matchesCatalogSearch(product, normalizedQuery)) suggestions.push(product);
      if (suggestions.length === MAX_SUGGESTIONS) break;
    }
  }
  const expanded = suggestions.length > 0;
  const activeProduct = expanded ? suggestions[activeIndex] : null;

  useLayoutEffect(() => {
    if (!expanded) return;
    const viewport = window.visualViewport;
    const fitList = () => {
      const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      setMaxHeight(Math.max(0, Math.min(320, bottom - formRef.current.getBoundingClientRect().bottom - 16)));
    };
    fitList();
    window.addEventListener('resize', fitList);
    window.addEventListener('scroll', fitList, { passive: true });
    viewport?.addEventListener('resize', fitList);
    viewport?.addEventListener('scroll', fitList);
    return () => {
      window.removeEventListener('resize', fitList);
      window.removeEventListener('scroll', fitList);
      viewport?.removeEventListener('resize', fitList);
      viewport?.removeEventListener('scroll', fitList);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    if (!expanded || activeIndex < 0) return;
    const list = listRef.current;
    const option = list.children[activeIndex];
    if (!option) return;
    const listRect = list.getBoundingClientRect();
    const optionRect = option.getBoundingClientRect();
    if (optionRect.bottom > listRect.bottom) list.scrollTop += optionRect.bottom - listRect.bottom;
    if (optionRect.top < listRect.top) list.scrollTop -= listRect.top - optionRect.top;
  }, [activeIndex, expanded]);

  function closeSuggestions() {
    setOpen(false);
    setActiveIndex(-1);
  }

  function changeQuery(value) {
    onChange(value);
    setOpen(true);
    setActiveIndex(-1);
    if (value.trim()) onSearch();
  }

  function submitQuery() {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;
    closeSuggestions();
    inputRef.current.blur();
    onSubmit(trimmedQuery);
  }

  function selectProduct(product) {
    closeSuggestions();
    inputRef.current.blur();
    onSelect(product);
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape' && expanded) {
      event.preventDefault();
      event.stopPropagation();
      closeSuggestions();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!normalizedQuery) return;
      event.preventDefault();
      setOpen(true);
      onSearch();
      if (expanded) {
        const last = suggestions.length - 1;
        setActiveIndex(event.key === 'ArrowDown'
          ? (activeIndex >= last ? 0 : activeIndex + 1)
          : (activeIndex <= 0 ? last : activeIndex - 1));
      }
    } else if (event.key === 'Enter' && activeProduct) {
      event.preventDefault();
      selectProduct(activeProduct);
    }
  }

  return (
    <form
      ref={formRef}
      role="search"
      aria-label="Watch search"
      onSubmit={(event) => {
        event.preventDefault();
        submitQuery();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeSuggestions();
      }}
      className={`relative rounded-full bg-[var(--sf-search-surface)] transition-colors focus-within:bg-[var(--sf-search-focus)] ${className}`}
    >
      <div className="flex items-center gap-1 p-0.5">
        <button type="submit" aria-label="Search catalog" className={SEARCH_ACTION}>
          <Search aria-hidden="true" className="h-4 w-4" />
        </button>
        <input
          ref={inputRef}
          type="text"
          inputMode="search"
          role="combobox"
          aria-label="Search watches"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={expanded ? listId : undefined}
          aria-activedescendant={activeProduct ? `${listId}-${activeIndex}` : undefined}
          placeholder="Search watches..."
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onFocus={() => {
            setOpen(true);
            if (normalizedQuery) onSearch();
          }}
          onChange={(event) => changeQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          className="min-h-11 min-w-0 flex-1 bg-transparent pl-1 pr-3 text-base text-neutral-950 outline-none placeholder:text-neutral-600 min-[1024px]:text-sm forced-colors:focus-visible:[outline:2px_solid_Highlight]"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            className={SEARCH_ACTION}
            onClick={() => {
              changeQuery('');
              inputRef.current.focus();
            }}
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>
      {expanded && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Watch suggestions"
          className={`absolute right-0 top-full z-10 mt-2 w-full overflow-y-auto overscroll-contain rounded-xl border border-neutral-200 bg-white p-1 shadow-lg ${dropdownClassName}`}
          style={{ maxHeight }}
        >
          {suggestions.map((product, index) => (
            <li
              key={product.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectProduct(product)}
              className="flex min-h-11 cursor-pointer items-center rounded-lg px-3 py-2 text-sm text-neutral-950 hover:bg-neutral-100 aria-selected:bg-neutral-200"
            >
              {product.name}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
