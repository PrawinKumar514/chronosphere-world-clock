import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiHome,
    FiStar,
    FiInfo,
    FiSearch,
    FiMenu,
    FiX,
    FiSettings,
    FiMap,
    FiCalendar,
} from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.svg';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { searchTimezones, getPopularTimezones } from '../utils/timezone';
import { generateId } from '../utils/constants';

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

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const location = useLocation();
    const searchRef = useRef(null);

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [clocks, setClocks] = useLocalStorage('chronosphere-clocks', []);
    const [is24Hour] = useLocalStorage('chronosphere-24hour', false);
    const [recentSearches, setRecentSearches] = useLocalStorage('chronosphere-recent-searches', []);

    const popularCities = React.useMemo(() => getPopularTimezones().slice(0, 8), []);

    const navigationItems = React.useMemo(() => {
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
                setResults(searchResults.slice(0, 8));
                setSelectedIndex(-1);
            } else {
                setResults([]);
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        if (!isSearchOpen) {
            setQuery('');
            setResults([]);
            setSelectedIndex(-1);
        }
    }, [isSearchOpen]);

    const handleSelect = (timezoneData) => {
        setClocks((prev) => {
            const list = prev || [];
            if (list.some((clock) => clock.city === timezoneData.city && clock.timezone === timezoneData.timezone)) {
                return list;
            }
            return [
                ...list,
                {
                    id: generateId(),
                    city: timezoneData.city || timezoneData.timezone.split('/').pop(),
                    country: timezoneData.country || '',
                    timezone: timezoneData.timezone,
                    utcOffset: timezoneData.utcOffset || '',
                    is24Hour,
                    addedAt: Date.now(),
                },
            ];
        });

        // Save to recent searches
        setRecentSearches((prev) => {
            const list = prev || [];
            const filtered = list.filter((item) => item.timezone !== timezoneData.timezone);
            return [timezoneData, ...filtered].slice(0, 5);
        });

        setIsSearchOpen(false);
        setQuery('');
        setResults([]);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isSearchOpen || navigationItems.length === 0) return;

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
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isSearchOpen, navigationItems, selectedIndex]);

    const navLinks = [
        { path: '/', label: 'Home', icon: FiHome },
        { path: '/favorites', label: 'Favorites', icon: FiStar },
        { path: '/map', label: 'World Map', icon: FiMap },
        { path: '/planner', label: 'Meeting Planner', icon: FiCalendar },
        { path: '/settings', label: 'Settings', icon: FiSettings },
        { path: '/about', label: 'About', icon: FiInfo },
    ];

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setIsSearchOpen(true);
                setTimeout(() => searchRef.current?.focus(), 100);
            }
            if (e.key === 'Escape') {
                setIsSearchOpen(false);
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-xl border-b border-dark-border/50 transition-colors duration-300 light:bg-light-bg/80 light:border-light-border/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center gap-2.5 group"
                        >
                            <img
                                src={logo}
                                alt="Chronosphere Logo"
                                className="h-8 w-8 object-cover object-left transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="text-lg font-bold tracking-tight text-neon-green hidden sm:block">
                                Chronosphere
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map(({ path, label, icon: Icon }) => (
                                <Link
                                    key={path}
                                    to={path}
                                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-2 ${
                                        location.pathname === path
                                            ? 'text-neon-green bg-neon-green-glow'
                                            : 'text-dark-text-dim hover:text-dark-text hover:bg-white/5 light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                    {location.pathname === path && (
                                        <motion.span
                                            layoutId="navbar-indicator"
                                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-neon-green rounded-full"
                                            transition={{ duration: 0.3 }}
                                        />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-3">
                            {/* Search button */}
                            <button
                                onClick={() => {
                                    setIsSearchOpen(true);
                                    setTimeout(
                                        () => searchRef.current?.focus(),
                                        100
                                    );
                                }}
                                className="p-2 rounded-lg text-dark-text-dim hover:text-dark-text hover:bg-white/5 transition-colors light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5"
                                aria-label="Search timezones (Ctrl+K)"
                            >
                                <FiSearch className="w-5 h-5" />
                            </button>

                            <ThemeToggle />

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden p-2 rounded-lg text-dark-text-dim hover:text-dark-text hover:bg-white/5 transition-colors light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5"
                                aria-label="Toggle menu"
                            >
                                {isOpen ? (
                                    <FiX className="w-5 h-5" />
                                ) : (
                                    <FiMenu className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                <motion.div
                    initial={false}
                    animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="md:hidden overflow-hidden border-t border-dark-border/30 light:border-light-border/30"
                >
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map(({ path, label, icon: Icon }) => (
                            <Link
                                key={path}
                                to={path}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                    location.pathname === path
                                        ? 'text-neon-green bg-neon-green-glow'
                                        : 'text-dark-text-dim hover:text-dark-text hover:bg-white/5 light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                {label}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </nav>

            {/* Search overlay */}
            {isSearchOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-sm"
                    onClick={() => setIsSearchOpen(false)}
                >
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="w-full max-w-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-text-dim light:text-light-text-dim" />
                            <input
                                ref={searchRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search cities, countries, or timezones…"
                                className="w-full pl-12 pr-4 py-3.5 bg-dark-card border border-dark-border rounded-2xl text-dark-text placeholder:text-dark-text-dim/60 focus:outline-none focus:border-neon-green focus:ring-2 focus:ring-neon-green/20 transition-all light:bg-light-card light:border-light-border light:text-light-text light:placeholder:text-light-text-dim/60"
                                aria-label="Search timezones"
                                role="combobox"
                                aria-expanded={isSearchOpen && results.length > 0}
                                aria-controls="navbar-search-results"
                                aria-autocomplete="list"
                            />
                            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-mono bg-dark-border/50 rounded-md text-dark-text-dim light:bg-light-border/50 light:text-light-text-dim">
                                ESC
                            </kbd>
                        </div>

                        {/* Search Results Dropdown */}
                        <AnimatePresence>
                            {isSearchOpen && (
                                <motion.div
                                    id="navbar-search-results"
                                    role="listbox"
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="mt-2 max-h-80 overflow-y-auto rounded-xl border border-dark-border bg-dark-card shadow-glass p-1 light:bg-light-card light:border-light-border"
                                >
                                    {/* Search Results */}
                                    {query.trim().length > 0 && results.length > 0 && (
                                        <div className="py-1">
                                            {results.map((result, idx) => (
                                                <button
                                                    key={`${result.timezone}-${idx}`}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={selectedIndex === idx}
                                                    onClick={() => handleSelect(result)}
                                                    className={`w-full px-4 py-3 text-left flex items-center justify-between rounded-lg transition-all ${
                                                        selectedIndex === idx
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
                                                                    key={`recent-nav-${item.timezone}-${index}`}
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
                                                                key={`popular-nav-${item.timezone}-${index}`}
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
                        <p className="mt-3 text-xs text-dark-text-dim/60 text-center light:text-light-text-dim/60">
                            Search for any city or timezone to add a new clock
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </>
    );
};

export default Navbar;