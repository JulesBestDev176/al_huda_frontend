'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useDebounce } from 'use-debounce';
import { getSuggestions } from '@/lib/api';

interface Props {
  defaultValue?: string;
  onSearch?: (query: string) => void;
  autoFocus?: boolean;
  size?: 'hero' | 'normal';
}

export function SearchBar({ defaultValue = '', onSearch, autoFocus, size = 'normal' }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [debouncedQuery] = useDebounce(query, 300);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    if (debouncedQuery.length < 2) { setSuggestions([]); return; }
    let cancelled = false;
    getSuggestions(debouncedQuery).then((s) => { if (!cancelled) setSuggestions(s); });
    return () => { cancelled = true; };
  }, [debouncedQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowSuggestions(false);
    if (onSearch) onSearch(query.trim());
    else router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const selectSuggestion = (s: string) => {
    setQuery(s);
    setShowSuggestions(false);
    router.push(`/search?q=${encodeURIComponent(s)}`);
  };

  const btnSize = size === 'hero' ? 'clamp(44px, 9vw, 56px)' : '44px';
  const inputPy = size === 'hero' ? 'clamp(9px, 2vw, 14px)' : '10px';
  const inputFs = size === 'hero' ? 'clamp(14px, 3.5vw, 17px)' : '15px';

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="search-pill" style={{ padding: size === 'hero' ? '8px 8px 8px clamp(14px, 4vw, 24px)' : '7px 7px 7px 18px' }}>
          <Search size={size === 'hero' ? 22 : 18} className="shrink-0" style={{ color: 'var(--muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            placeholder="Rechercher un hadith, un thème..."
            style={{ fontSize: inputFs, padding: `${inputPy} 0` }}
          />
          <button
            type="submit"
            className="search-pill__btn"
            style={{ width: btnSize, height: btnSize }}
            aria-label="Rechercher"
          >
            <Search size={size === 'hero' ? 22 : 18} />
          </button>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-[var(--hair)] bg-[var(--card)] shadow-lg">
          {suggestions.map((s, i) => (
            <li key={i}>
              <button
                onMouseDown={() => selectSuggestion(s)}
                className="flex w-full items-center gap-3 px-5 py-3 text-left text-sm transition-colors hover:bg-[var(--green-tint)]"
              >
                <Search size={14} className="shrink-0 text-[var(--muted)]" />
                <span className="line-clamp-1 text-[var(--ink-2)]">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
