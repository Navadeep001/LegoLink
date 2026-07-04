'use client';

import { Search, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || 'Search hackathons by name, tag, or organizer...'}
          className="w-full rounded-lg border border-gray-300 dark:border-brand-navy/40 bg-white dark:bg-brand-card py-2.5 pl-9 pr-4 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand transition-colors duration-300"
        />
      </div>
      <button className="flex items-center gap-2 rounded-lg border border-gray-300 dark:border-brand-navy/40 bg-white dark:bg-brand-card px-3 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-brand-navy/20 transition-all duration-300">
        <SlidersHorizontal size={16} />
        Filters
      </button>
    </div>
  );
}
