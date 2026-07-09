import React, { useState, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FiArrowLeft,
    FiDownload,
    FiUpload,
    FiSearch,
    FiTrash2,
} from 'react-icons/fi';

import Header from '../components/Header';
import ClockGrid from '../components/ClockGrid';
import EmptyState from '../components/EmptyState';

import { useLocalStorage } from '../hooks/useLocalStorage';

const Favorites = () => {
    const navigate = useNavigate();

    const [clocks, setClocks] = useLocalStorage(
        'chronosphere-clocks',
        []
    );

    const [favorites, setFavorites] = useLocalStorage(
        'chronosphere-favorites',
        []
    );

    const [pinned, setPinned] = useLocalStorage(
        'chronosphere-pinned',
        []
    );

    const [viewMode] = useLocalStorage(
        'chronosphere-view-mode',
        'digital'
    );

    // Filter, search, sort, and bulk select states
    const [searchQuery, setSearchQuery] = useState('');
    const [continentFilter, setContinentFilter] = useState('all');
    const [sortBy, setSortBy] = useState('default');
    const [isBulkMode, setIsBulkMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState([]);

    const deleteClock = useCallback(
        (id) => {
            setClocks((prev) =>
                prev.filter((clock) => clock.id !== id)
            );

            setFavorites((prev) =>
                prev.filter((fav) => fav !== id)
            );

            setPinned((prev) =>
                prev.filter((pin) => pin !== id)
            );
        },
        [setClocks, setFavorites, setPinned]
    );

    const toggleFavorite = useCallback(
        (id) => {
            setFavorites((prev) =>
                prev.includes(id)
                    ? prev.filter((fav) => fav !== id)
                    : [...prev, id]
            );
        },
        [setFavorites]
    );

    const togglePin = useCallback(
        (id) => {
            setPinned((prev) =>
                prev.includes(id)
                    ? prev.filter((pin) => pin !== id)
                    : [...prev, id]
            );
        },
        [setPinned]
    );

    const processedClocks = useMemo(() => {
        let list = clocks.filter((clock) => favorites.includes(clock.id));

        // Filter by search query
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter(
                (clock) =>
                    clock.city.toLowerCase().includes(q) ||
                    clock.country.toLowerCase().includes(q) ||
                    clock.timezone.toLowerCase().includes(q)
            );
        }

        // Filter by continent
        if (continentFilter !== 'all') {
            list = list.filter((clock) =>
                clock.timezone.toLowerCase().startsWith(continentFilter.toLowerCase() + '/')
            );
        }

        // Sorting
        if (sortBy === 'name') {
            list.sort((a, b) => a.city.localeCompare(b.city));
        } else if (sortBy === 'timezone') {
            const parseOffset = (offsetStr) => {
                if (!offsetStr || offsetStr === 'GMT' || offsetStr === 'UTC') return 0;
                const match = offsetStr.match(/(?:GMT|UTC)([+-])(\d{1,2}):?(\d{2})?/);
                if (!match) return 0;
                const sign = match[1] === '+' ? 1 : -1;
                const hours = parseInt(match[2], 10);
                const minutes = match[3] ? parseInt(match[3], 10) : 0;
                return sign * (hours * 60 + minutes);
            };
            list.sort((a, b) => parseOffset(a.utcOffset) - parseOffset(b.utcOffset));
        } else if (sortBy === 'date') {
            list.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
        }

        return list;
    }, [clocks, favorites, searchQuery, continentFilter, sortBy]);

    const exportFavorites = () => {
        const blob = new Blob(
            [
                JSON.stringify(
                    {
                        exportedAt: new Date().toISOString(),
                        favorites: clocks.filter((clock) => favorites.includes(clock.id)),
                    },
                    null,
                    2
                ),
            ],
            {
                type: 'application/json',
            }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `chronosphere-favorites-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleImportFavorites = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target?.result);
                if (data && Array.isArray(data.favorites)) {
                    const importedFavorites = data.favorites;

                    setClocks((prev) => {
                        const list = prev || [];
                        const merged = [...list];
                        importedFavorites.forEach((item) => {
                            if (!merged.some((clock) => clock.timezone === item.timezone)) {
                                merged.push(item);
                            }
                        });
                        return merged;
                    });

                    setFavorites((prev) => {
                        const list = prev || [];
                        const merged = [...list];
                        importedFavorites.forEach((item) => {
                            if (!merged.includes(item.id)) {
                                merged.push(item.id);
                            }
                        });
                        return merged;
                    });

                    alert('Favorites imported successfully!');
                } else {
                    alert('Invalid backup structure.');
                }
            } catch (err) {
                alert('Import failed: ' + err.message);
            }
        };
        reader.readAsText(file);
    };

    // Bulk Select Handlers
    const handleSelectToggle = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleSelectAll = () => {
        setSelectedIds(processedClocks.map((c) => c.id));
    };

    const handleDeselectAll = () => {
        setSelectedIds([]);
    };

    const handleBulkDelete = () => {
        if (
            window.confirm(
                `Are you sure you want to remove the ${selectedIds.length} selected clock(s) from favorites?`
            )
        ) {
            setFavorites((prev) => prev.filter((id) => !selectedIds.includes(id)));
            setPinned((prev) => prev.filter((id) => !selectedIds.includes(id)));
            setSelectedIds([]);
            setIsBulkMode(false);
        }
    };

    const stats = useMemo(
        () => ({
            total: clocks.filter((c) => favorites.includes(c.id)).length,
            favorites: clocks.filter((c) => favorites.includes(c.id)).length,
            timezones: new Set(
                clocks.filter((c) => favorites.includes(c.id)).map((c) => c.timezone)
            ).size,
            countries: new Set(
                clocks.filter((c) => favorites.includes(c.id)).map((c) => c.country)
            ).size,
        }),
        [clocks, favorites]
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <Header
                    title="⭐ Favorites"
                    subtitle="Quick access to your most important world clocks."
                    stats={stats}
                />

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={exportFavorites}
                        className="rounded-xl border border-dark-border bg-dark-card px-4 py-2 text-sm transition-all hover:border-neon-green/30 hover:text-neon-green light:border-light-border light:bg-light-card"
                    >
                        <FiDownload className="mr-2 inline" />
                        Export
                    </button>

                    <label className="rounded-xl border border-dark-border bg-dark-card px-4 py-2 text-sm transition-all hover:border-neon-green/30 hover:text-neon-green cursor-pointer light:border-light-border light:bg-light-card flex items-center">
                        <FiUpload className="mr-2" />
                        Import
                        <input
                            type="file"
                            accept=".json"
                            onChange={handleImportFavorites}
                            className="hidden"
                        />
                    </label>

                    <Link
                        to="/"
                        className="rounded-xl border border-dark-border bg-dark-card px-4 py-2 text-sm transition-all hover:border-neon-green/30 hover:text-neon-green light:border-light-border light:bg-light-card"
                    >
                        <FiArrowLeft className="mr-2 inline" />
                        Home
                    </Link>
                </div>
            </div>

            {clocks.filter((c) => favorites.includes(c.id)).length > 0 ? (
                <div className="space-y-4">
                    {/* Controls Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-dark-border bg-dark-card backdrop-blur-sm light:border-light-border light:bg-light-card">
                        {/* Search input */}
                        <div className="relative w-full max-w-xs">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-text-dim/60 light:text-light-text-dim/60" />
                            <input
                                type="text"
                                placeholder="Search favorites..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-black/10 border border-dark-border/40 text-dark-text focus:outline-none focus:border-neon-green light:bg-black/5 light:text-light-text"
                            />
                        </div>

                        {/* Sorting and Filtering dropdowns */}
                        <div className="flex flex-wrap items-center gap-3">
                            <select
                                value={continentFilter}
                                onChange={(e) => setContinentFilter(e.target.value)}
                                className="px-3 py-2 text-sm rounded-xl border border-dark-border bg-dark-card text-dark-text outline-none focus:border-neon-green light:border-light-border light:bg-light-card light:text-light-text"
                            >
                                <option value="all">All Continents</option>
                                <option value="Asia">Asia</option>
                                <option value="Europe">Europe</option>
                                <option value="America">America</option>
                                <option value="Africa">Africa</option>
                                <option value="Australia">Australia</option>
                                <option value="Pacific">Pacific</option>
                                <option value="Atlantic">Atlantic</option>
                                <option value="Indian">Indian Ocean</option>
                            </select>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-3 py-2 text-sm rounded-xl border border-dark-border bg-dark-card text-dark-text outline-none focus:border-neon-green light:border-light-border light:bg-light-card light:text-light-text"
                            >
                                <option value="default">Default Sort</option>
                                <option value="name">City Name</option>
                                <option value="timezone">Timezone Offset</option>
                                <option value="date">Date Added</option>
                            </select>

                            <button
                                onClick={() => {
                                    setIsBulkMode(!isBulkMode);
                                    setSelectedIds([]);
                                }}
                                className={`px-4 py-2 text-sm rounded-xl border transition-all ${
                                    isBulkMode
                                        ? 'bg-neon-green/10 border-neon-green text-neon-green'
                                        : 'border-dark-border bg-dark-card text-dark-text hover:border-neon-green/30 light:border-light-border light:bg-light-card light:text-light-text'
                                }`}
                            >
                                {isBulkMode ? 'Cancel Selection' : 'Select Clocks'}
                            </button>
                        </div>
                    </div>

                    {/* Bulk Selection Actions */}
                    {isBulkMode && (
                        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-neon-green/5 border border-neon-green/10 rounded-xl text-xs">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handleSelectAll}
                                    className="px-2.5 py-1.5 rounded-lg bg-black/10 hover:bg-black/20 border border-dark-border text-dark-text light:bg-black/5 light:text-light-text transition-all font-medium"
                                >
                                    Select All
                                </button>
                                <button
                                    onClick={handleDeselectAll}
                                    className="px-2.5 py-1.5 rounded-lg bg-black/10 hover:bg-black/20 border border-dark-border text-dark-text light:bg-black/5 light:text-light-text transition-all font-medium"
                                >
                                    Deselect All
                                </button>
                                <span className="text-dark-text-dim/80 light:text-light-text-dim/80 ml-2">
                                    {selectedIds.length} clock{selectedIds.length === 1 ? '' : 's'} selected
                                </span>
                            </div>

                            <button
                                onClick={handleBulkDelete}
                                disabled={selectedIds.length === 0}
                                className="px-4 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                            >
                                <FiTrash2 /> Delete Selected
                            </button>
                        </div>
                    )}

                    {processedClocks.length > 0 ? (
                        <ClockGrid
                            clocks={processedClocks}
                            favorites={favorites}
                            pinned={pinned}
                            viewMode={viewMode}
                            onDelete={deleteClock}
                            onToggleFavorite={toggleFavorite}
                            onTogglePin={togglePin}
                            onToggleView={() => {}}
                            selectedIds={selectedIds}
                            onSelectToggle={isBulkMode ? handleSelectToggle : null}
                        />
                    ) : (
                        <div className="p-12 text-center border border-dark-border border-dashed rounded-2xl text-dark-text-dim light:border-light-border light:text-light-text-dim">
                            No favorite clocks match your search criteria.
                        </div>
                    )}
                </div>
            ) : (
                <EmptyState
                    title="No Favorite Clocks"
                    description="Star any clock from the Home page to see it here."
                    onAdd={() => navigate('/')}
                />
            )}
        </div>
    );
};

export default Favorites;