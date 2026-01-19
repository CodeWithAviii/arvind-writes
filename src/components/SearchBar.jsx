import React, { useState, useEffect, useRef } from 'react';

function SearchBar({ onSearch, placeholder = "Search posts..." }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  // Keyboard shortcut: Ctrl+K to focus search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      // Escape to clear and blur
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        setQuery('');
        onSearch('');
        inputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearch]);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-md mx-auto">

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-3 input-modern rounded-xl text-base"
      />

      {/* Right side: Clear button & Shortcut hint */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-2">
        {query && (
          <button
            onClick={handleClear}
            className="p-1 rounded-lg hover:bg-theme-tertiary transition-colors"
            aria-label="Clear search"
          >
            <svg 
              className="w-4 h-4 text-theme-muted hover:text-theme-primary" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </button>
        )}
        {!query && (
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-theme-muted bg-theme-tertiary rounded-md border border-theme">
            <span className="text-xs">⌘</span>K
          </kbd>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
