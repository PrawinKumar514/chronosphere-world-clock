import React, { useState, useEffect, useMemo } from 'react';
import {
    ComposableMap,
    Geographies,
    Geography,
    Marker,
    ZoomableGroup
} from 'react-simple-maps';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiZoomIn,
    FiZoomOut,
    FiMaximize,
    FiMapPin,
    FiX
} from 'react-icons/fi';

import Header from '../components/Header';
import ClockCard from '../components/ClockCard';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Standard World TopoJSON URL
const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Static coordinates map [longitude, latitude]
const PRESET_COORDINATES = {
    'america/new_york': [-74.006, 40.7128],
    'america/los_angeles': [-118.2437, 34.0522],
    'america/chicago': [-87.6298, 41.8781],
    'america/denver': [-104.9903, 39.7392],
    'america/phoenix': [-112.074, 33.4484],
    'america/anchorage': [-149.9003, 61.2181],
    'america/honolulu': [-157.8583, 21.3069],
    'america/toronto': [-79.3832, 43.6532],
    'america/vancouver': [-123.1207, 49.2827],
    'america/mexico_city': [-99.1332, 19.4326],
    'america/sao_paulo': [-46.6333, -23.5505],
    'america/buenos_aires': [-58.3816, -34.6037],
    'europe/london': [-0.1278, 51.5074],
    'europe/paris': [2.3522, 48.8566],
    'europe/berlin': [13.405, 52.52],
    'europe/rome': [12.4964, 41.9028],
    'europe/madrid': [-3.7038, 40.4168],
    'europe/moscow': [37.6173, 55.7558],
    'europe/istanbul': [28.9784, 41.0082],
    'asia/kolkata': [88.3639, 22.5726],
    'asia/calcutta': [88.3639, 22.5726],
    'asia/tokyo': [139.6917, 35.6895],
    'asia/seoul': [126.978, 37.5665],
    'asia/singapore': [103.8198, 1.3521],
    'asia/dubai': [55.2708, 25.2048],
    'asia/hong_kong': [114.1694, 22.3193],
    'asia/jakarta': [106.8272, -6.2088],
    'asia/bangkok': [100.5018, 13.7563],
    'australia/sydney': [151.2093, -33.8688],
    'australia/melbourne': [144.9631, -37.8136],
    'australia/brisbane': [153.0251, -27.4698],
    'australia/perth': [115.8605, -31.9505],
    'pacific/auckland': [174.7633, -36.8485],
    'africa/cairo': [31.2357, 30.0444],
    'africa/johannesburg': [28.0473, -26.2041],
    'africa/nairobi': [36.8219, -1.2921],
    'africa/lagos': [3.3792, 6.5244],
};

const WorldMap = () => {
    const [clocks, setClocks] = useLocalStorage('chronosphere-clocks', []);
    const [favorites, setFavorites] = useLocalStorage('chronosphere-favorites', []);
    const [pinned, setPinned] = useLocalStorage('chronosphere-pinned', []);
    const [theme] = useLocalStorage('chronosphere-theme', 'dark');
    const [coordsCache, setCoordsCache] = useLocalStorage('chronosphere-coords-cache', {});

    const [position, setPosition] = useState({ coordinates: [0, 0], zoom: 1 });
    const [activeClock, setActiveClock] = useState(null);

    const isDark = theme === 'dark';

    // Fetch missing coordinates for customized timezone adds
    useEffect(() => {
        const fetchMissingCoords = async () => {
            const newCache = { ...coordsCache };
            let updated = false;

            for (const clock of clocks) {
                const tzLower = clock.timezone.toLowerCase();
                if (!PRESET_COORDINATES[tzLower] && !newCache[tzLower]) {
                    try {
                        const city = clock.timezone.split('/').pop()?.replace(/_/g, ' ') ?? clock.city;
                        const response = await fetch(
                            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
                                city
                            )}&count=1&language=en&format=json`
                        );
                        if (response.ok) {
                            const json = await response.json();
                            if (json.results?.length) {
                                newCache[tzLower] = [
                                    json.results[0].longitude,
                                    json.results[0].latitude
                                ];
                                updated = true;
                            }
                        }
                    } catch (e) {
                        console.error('Error fetching coordinates for', clock.city, e);
                    }
                }
            }

            if (updated) {
                setCoordsCache(newCache);
            }
        };

        if (clocks.length > 0) {
            fetchMissingCoords();
        }
    }, [clocks, coordsCache, setCoordsCache]);

    // Map clocks to coordinates
    const mapMarkers = useMemo(() => {
        return clocks.map((clock) => {
            const tzLower = clock.timezone.toLowerCase();
            const coords = PRESET_COORDINATES[tzLower] || coordsCache[tzLower];
            return {
                ...clock,
                coords
            };
        }).filter(marker => marker.coords);
    }, [clocks, coordsCache]);

    const handleZoomIn = () => {
        if (position.zoom >= 8) return;
        setPosition((prev) => ({ ...prev, zoom: prev.zoom * 1.5 }));
    };

    const handleZoomOut = () => {
        if (position.zoom <= 1) return;
        setPosition((prev) => ({ ...prev, zoom: prev.zoom / 1.5 }));
    };

    const handleReset = () => {
        setPosition({ coordinates: [0, 0], zoom: 1 });
    };

    const handleMoveEnd = (pos) => {
        setPosition(pos);
    };

    const handleMarkerClick = (marker) => {
        setActiveClock(marker);
        setPosition({ coordinates: marker.coords, zoom: 3 });
    };

    const handleToggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
        );
    };

    const handleTogglePin = (id) => {
        setPinned((prev) =>
            prev.includes(id) ? prev.filter((pin) => pin !== id) : [...prev, id]
        );
    };

    const handleDeleteClock = (id) => {
        setClocks((prev) => prev.filter((c) => c.id !== id));
        if (activeClock?.id === id) {
            setActiveClock(null);
        }
    };

    const stats = {
        total: clocks.length,
        favorites: favorites.length,
        timezones: new Set(clocks.map((c) => c.timezone)).size,
        countries: new Set(clocks.map((c) => c.country)).size,
    };

    return (
        <div className="space-y-8">
            <Header
                title="🗺️ World Map"
                subtitle="Track your configured world clocks visually on an interactive map."
                stats={stats}
                hideStatsCard
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Map Panel */}
                <div className="lg:col-span-2 relative rounded-2xl border border-dark-border bg-dark-card p-4 backdrop-blur-sm light:border-light-border light:bg-light-card overflow-hidden h-[500px] flex items-center justify-center">
                    <ComposableMap
                        projectionConfig={{ scale: 145 }}
                        className="w-full h-full outline-none"
                    >
                        <ZoomableGroup
                            zoom={position.zoom}
                            center={position.coordinates}
                            onMoveEnd={handleMoveEnd}
                        >
                            <Geographies geography={geoUrl}>
                                {({ geographies }) =>
                                    geographies.map((geo) => (
                                        <Geography
                                            key={geo.rsmKey}
                                            geography={geo}
                                            fill={isDark ? '#151518' : '#eef2f3'}
                                            stroke={isDark ? '#26262b' : '#cfd8dc'}
                                            strokeWidth={0.5}
                                            style={{
                                                default: { outline: 'none' },
                                                hover: { fill: isDark ? '#1a1a1f' : '#e2e8f0', outline: 'none' },
                                                pressed: { outline: 'none' }
                                            }}
                                        />
                                    ))
                                }
                            </Geographies>

                            {mapMarkers.map((marker) => (
                                <Marker
                                    key={marker.id}
                                    coordinates={marker.coords}
                                    onClick={() => handleMarkerClick(marker)}
                                    className="cursor-pointer"
                                >
                                    <g>
                                        <circle
                                            r={activeClock?.id === marker.id ? 8 : 5}
                                            fill="#00ff88"
                                            stroke={isDark ? '#000000' : '#ffffff'}
                                            strokeWidth={1.5}
                                            className={activeClock?.id === marker.id ? 'animate-pulse' : ''}
                                        />
                                        <circle
                                            r={activeClock?.id === marker.id ? 16 : 10}
                                            fill="#00ff88"
                                            opacity={0.25}
                                            className="animate-glow-pulse"
                                        />
                                    </g>
                                    <text
                                        textAnchor="middle"
                                        y={-14}
                                        className="text-[9px] font-bold fill-dark-text light:fill-light-text select-none font-mono"
                                        style={{ pointerEvents: 'none' }}
                                    >
                                        {marker.city}
                                    </text>
                                </Marker>
                            ))}
                        </ZoomableGroup>
                    </ComposableMap>

                    {/* Zoom / Reset Controls */}
                    <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                        <button
                            onClick={handleZoomIn}
                            className="p-2 rounded-lg border border-dark-border bg-dark-card hover:border-neon-green/30 text-dark-text light:border-light-border light:bg-light-card light:text-light-text transition-all"
                            aria-label="Zoom in"
                        >
                            <FiZoomIn className="w-4 h-4" />
                        </button>
                        <button
                            onClick={handleZoomOut}
                            className="p-2 rounded-lg border border-dark-border bg-dark-card hover:border-neon-green/30 text-dark-text light:border-light-border light:bg-light-card light:text-light-text transition-all"
                            aria-label="Zoom out"
                        >
                            <FiZoomOut className="w-4 h-4" />
                        </button>
                        <button
                            onClick={handleReset}
                            className="p-2 rounded-lg border border-dark-border bg-dark-card hover:border-neon-green/30 text-dark-text light:border-light-border light:bg-light-card light:text-light-text transition-all"
                            aria-label="Reset view"
                        >
                            <FiMaximize className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Clock Side Panel */}
                <div className="space-y-4">
                    <div className="rounded-2xl border border-dark-border bg-dark-card p-4 backdrop-blur-sm light:border-light-border light:bg-light-card">
                        <h3 className="text-sm font-semibold text-dark-text-dim light:text-light-text-dim mb-3 flex items-center gap-1.5">
                            <FiMapPin /> Configured World Clocks ({mapMarkers.length})
                        </h3>

                        <div className="max-h-[160px] overflow-y-auto space-y-1.5 scrollbar-thin pr-1">
                            {mapMarkers.map((marker) => (
                                <button
                                    key={marker.id}
                                    onClick={() => handleMarkerClick(marker)}
                                    className={`w-full px-3 py-2 text-left rounded-xl transition-all border flex items-center justify-between ${
                                        activeClock?.id === marker.id
                                            ? 'bg-neon-green/10 border-neon-green/30 text-neon-green'
                                            : 'border-transparent bg-white/5 hover:bg-white/10 text-dark-text light:bg-black/5 light:hover:bg-black/10 light:text-light-text'
                                    }`}
                                >
                                    <span className="text-xs font-semibold truncate">
                                        {marker.city}, {marker.country}
                                    </span>
                                    <span className="text-[10px] opacity-60 font-mono">
                                        {marker.utcOffset}
                                    </span>
                                </button>
                            ))}

                            {mapMarkers.length === 0 && (
                                <div className="text-xs text-dark-text-dim/60 light:text-light-text-dim/60 p-4 text-center">
                                    No dashboard clocks to map. Add clocks from Home page!
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Dynamic Selected Details Card */}
                    <AnimatePresence mode="wait">
                        {activeClock && (
                            <motion.div
                                key={activeClock.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.2 }}
                                className="relative"
                            >
                                <button
                                    onClick={() => setActiveClock(null)}
                                    className="absolute -top-2.5 -right-2.5 p-1 rounded-full border border-dark-border bg-dark-card hover:text-red-400 z-10 transition-all light:border-light-border light:bg-light-card"
                                    aria-label="Close details"
                                >
                                    <FiX className="w-3.5 h-3.5" />
                                </button>

                                <ClockCard
                                    clock={activeClock}
                                    onDelete={handleDeleteClock}
                                    onToggleFavorite={handleToggleFavorite}
                                    onTogglePin={handleTogglePin}
                                    isFavorite={favorites.includes(activeClock.id)}
                                    isPinned={pinned.includes(activeClock.id)}
                                    viewMode="digital"
                                    index={0}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default WorldMap;
