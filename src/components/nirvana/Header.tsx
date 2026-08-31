'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';

const FILTERS = [
  { key: 'popular', label: 'POPULER' },
  { key: 'manga', label: 'MANGA' },
  { key: 'manhwa', label: 'MANHWA' },
  { key: 'manhua', label: 'MANHUA' },
];

interface HeaderProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onSearch: (query: string) => void;
  onLogoClick: () => void;
}

export default function Header({ activeFilter, onFilterChange, onSearch, onLogoClick }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchChange = (val: string) => {
    setSearchValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.trim().length > 2) {
      debounceRef.current = setTimeout(() => {
        onSearch(val.trim());
      }, 500);
    } else if (val.trim().length === 0) {
      onLogoClick();
    }
  };

  const handleFilterClick = (key: string) => {
    onFilterChange(key);
    setMobileMenuOpen(false);
    setSearchValue('');
  };

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Top Row */}
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-purple-500 via-violet-500 to-red-500 bg-clip-text text-transparent hover:opacity-90 transition-opacity shrink-0"
          >
            NirvanaComics
          </button>

          {/* Desktop Search Bar */}
          <div className="hidden sm:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-purple-400 transition-colors" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Cari komik..."
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all"
              />
            </div>
          </div>

          {/* Mobile Icons */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-zinc-400 hover:text-purple-400 transition-colors"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-purple-400 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="sm:hidden pb-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-purple-400 transition-colors" />
              <input
                ref={inputRef}
                type="text"
                value={searchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Cari komik..."
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all"
              />
            </div>
          </div>
        )}

        {/* Filter Tabs - Desktop */}
        <div className="hidden sm:flex items-center gap-1 pb-2 -mt-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => handleFilterClick(f.key)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeFilter === f.key
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Filter Tabs - Mobile */}
        {mobileMenuOpen && (
          <div className="sm:flex sm:items-center sm:gap-1 sm:pb-2 sm:-mt-1">
            <div className="sm:hidden flex flex-wrap gap-2 pb-3">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => handleFilterClick(f.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    activeFilter === f.key
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
