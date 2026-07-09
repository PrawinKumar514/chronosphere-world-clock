import React, { useState, useEffect, useRef, memo, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';
import { searchTimezones, getPopularTimezones } from '../utils/timezone';
import { useLocalStorage } from '../hooks/useLocalStorage';

const highlightMatch = (text, query) => {
    if (!query) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi'));
    return (
        <span>
            {parts.map((part, index) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <mark key={index} className="bg-neon-green/20 text-neon-green px-0.5 rounded-sm">
                        {part}
                    </mark>
                ) : (
                    part
                )
            )}
        </span>
    );
};

const SearchBar = memo(({ onSelect, placeholder = 'Search cities…' }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [recentSearches, setRecentSearches] = useLocalStorage('chronosphere-recent-searches', []);

    const inputRef = useRef(null);
    const containerRef = useRef(null);

    const popularCities = useMemo(() => getPopularTimezones().slice(0, 8), []);

    // Navigation items computed dynamically based on query state
    const navigationItems = useMemo(() => {
        if (query.trim().length > 0) {
            return results;
        }
        return [...recentSearches, ...popularCities];
    }, [query, results, recentSearches, popularCities]);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim().length > 0) {
                const searchResults = searchTimezones(query);
                setResults(searchResults.slice(0, 10));
                setSelectedIndex(-1);
            } else {
                setResults([]);
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(timer);
    }, [query]);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen || navigationItems.length === 0) return;

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setSelectedIndex((prev) =>
                        Math.min(prev + 1, navigationItems.length - 1)
                    );
                    break;

                case 'ArrowUp':
                    e.preventDefault();
                    setSelectedIndex((prev) =>
                        Math.max(prev - 1, -1)
                    );
                    break;

                case 'Enter':
                    if (selectedIndex >= 0) {
                        e.preventDefault();
                        handleSelect(navigationItems[selectedIndex]);
                    }
                    break;

                case 'Escape':
                    setIsOpen(false);
                    inputRef.current?.blur();
                    break;

                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, navigationItems, selectedIndex]);

    const handleSelect = (result) => {
        // Save to recent searches
        setRecentSearches((prev) => {
            const list = prev || [];
            const filtered = list.filter((item) => item.timezone !== result.timezone);
            return [result, ...filtered].slice(0, 5);
        });

        onSelect(result);
        setQuery('');
        setResults([]);
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
    };

    const handleClear = () => {
        setQuery('');
        setResults([]);
        setSelectedIndex(-1);
        inputRef.current?.focus();
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-md"
        >
            <div className="relative">
                <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-text-dim/60 light:text-light-text-dim/60" />

                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder={placeholder}
                    autoComplete="off"
                    aria-label="Search Timezones"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-dark-card border border-dark-border text-dark-text placeholder:text-dark-text-dim/50 focus:outline-none focus:ring-2 focus:ring-neon-green/20 focus:border-neon-green transition-all light:bg-light-card light:border-light-border light:text-light-text light:placeholder:text-light-text-dim/50"
                />

                {query && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-dark-text-dim hover:text-dark-text hover:bg-white/5 transition-colors light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5"
                        aria-label="Clear Search"
                    >
                        <FiX className="w-4 h-4" />
                    </button>
                )}
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 right-0 mt-2 z-50 max-h-80 overflow-y-auto rounded-xl border border-dark-border bg-dark-card shadow-glass p-1 light:bg-light-card light:border-light-border"
                    >
                        {/* Results list when searching */}
                        {query.trim().length > 0 && results.length > 0 && (
                            <div className="py-1">
                                {results.map((result, index) => (
                                    <button
                                        key={`${result.timezone}-${index}`}
                                        type="button"
                                        onClick={() => handleSelect(result)}
                                        className={`w-full px-4 py-3 text-left flex items-center justify-between rounded-lg transition-all ${
                                            selectedIndex === index
                                                ? 'bg-neon-green/10 border-l-2 border-neon-green'
                                                : 'hover:bg-white/5 light:hover:bg-black/5'
                                        }`}
                                    >
                                        <div>
                                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                                {result.flagEmoji}{' '}
                                                {highlightMatch(result.city, query)},{' '}
                                                {highlightMatch(result.country, query)}
                                            </div>
                                            <div className="text-xs text-dark-text-dim/60 light:text-light-text-dim/60 font-mono">
                                                {highlightMatch(result.timezone, query)}
                                            </div>
                                        </div>
                                        <span className="text-xs text-dark-text-dim/40 light:text-light-text-dim/40 font-mono">
                                            {highlightMatch(result.utcOffset, query)}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Recent & Popular when query is empty */}
                        {query.trim().length === 0 && (
                            <div className="p-3 space-y-4">
                                {recentSearches.length > 0 && (
                                    <div>
                                        <div className="text-xs font-semibold uppercase tracking-wider text-dark-text-dim/50 mb-2 light:text-light-text-dim/50">
                                            Recent Searches
                                        </div>
                                        <div className="space-y-1">
                                            {recentSearches.map((item, index) => {
                                                const globalIndex = index;
                                                return (
                                                    <button
                                                        key={`recent-${item.timezone}-${index}`}
                                                        type="button"
                                                        onClick={() => handleSelect(item)}
                                                        className={`w-full px-3 py-2 text-left flex items-center justify-between rounded-lg transition-all ${
                                                            selectedIndex === globalIndex
                                                                ? 'bg-neon-green/10 border-l-2 border-neon-green'
                                                                : 'hover:bg-white/5 light:hover:bg-black/5'
                                                        }`}
                                                    >
                                                        <span className="text-sm text-dark-text light:text-light-text">
                                                            {item.flagEmoji} {item.city}, {item.country}
                                                        </span>
                                                        <span className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50 font-mono">
                                                            {item.utcOffset}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <div className="text-xs font-semibold uppercase tracking-wider text-dark-text-dim/50 mb-2 light:text-light-text-dim/50">
                                        Popular Cities
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {popularCities.map((item, index) => {
                                            const globalIndex = recentSearches.length + index;
                                            return (
                                                <button
                                                    key={`popular-${item.timezone}-${index}`}
                                                    type="button"
                                                    onClick={() => handleSelect(item)}
                                                    className={`px-3 py-2 text-left rounded-lg border border-transparent transition-all flex items-center gap-1.5 ${
                                                        selectedIndex === globalIndex
                                                            ? 'bg-neon-green/10 border-neon-green'
                                                            : 'bg-white/5 hover:bg-white/10 light:bg-black/5 light:hover:bg-black/10'
                                                    }`}
                                                >
                                                    <span className="text-xs font-medium text-dark-text light:text-light-text truncate">
                                                        {item.flagEmoji} {item.city}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Empty search state */}
                        {query.trim().length > 0 && results.length === 0 && (
                            <div className="p-4 text-center text-sm text-dark-text-dim light:text-light-text-dim">
                                No results found for "<strong>{query}</strong>"
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;