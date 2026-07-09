import React, { useState, useMemo, useEffect } from 'react';
import {
    FiCalendar,
    FiPlus,
    FiX,
    FiSearch,
    FiClock,
    FiCopy,
    FiAward,
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

import Header from '../components/Header';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { searchTimezones } from '../utils/timezone';
import { generateId } from '../utils/constants';

const getHourStatus = (hour) => {
    if (hour >= 9 && hour < 17) return 'working'; // 9 AM - 5 PM
    if (hour >= 7 && hour < 22) return 'waking';  // 7 AM - 9 AM, 5 PM - 10 PM
    return 'sleeping';                            // 10 PM - 7 AM
};

const MeetingPlanner = () => {
    const [dashboardClocks] = useLocalStorage('chronosphere-clocks', []);
    const [is24Hour] = useLocalStorage('chronosphere-24hour', false);

    // Persisted Planner states
    const [plannerData, setPlannerData] = useLocalStorage('chronosphere-meeting-planner', {
        selectedDate: new Date().toISOString().split('T')[0],
        selectedHour: 9,
        cities: [],
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [copyFeedback, setCopyFeedback] = useState(false);

    // Default initializer: prefill with dashboard clocks if planner cities are empty
    useEffect(() => {
        if (!plannerData.cities || plannerData.cities.length === 0) {
            if (dashboardClocks && dashboardClocks.length > 0) {
                setPlannerData((prev) => ({
                    ...prev,
                    cities: dashboardClocks.map((c) => ({
                        id: c.id,
                        city: c.city,
                        country: c.country,
                        timezone: c.timezone,
                        utcOffset: c.utcOffset,
                    })),
                }));
            } else {
                // Fallback to local timezone
                try {
                    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
                    const city = localTz.split('/').pop()?.replace(/_/g, ' ') || 'Local';
                    setPlannerData((prev) => ({
                        ...prev,
                        cities: [
                            {
                                id: 'primary-local',
                                city,
                                country: 'Primary Location',
                                timezone: localTz,
                                utcOffset: '',
                            },
                        ],
                    }));
                } catch {}
            }
        }
    }, [dashboardClocks, plannerData.cities, setPlannerData]);

    const cities = useMemo(() => plannerData.cities || [], [plannerData.cities]);
    const selectedDate = useMemo(() => plannerData.selectedDate || new Date().toISOString().split('T')[0], [plannerData.selectedDate]);
    const selectedHour = useMemo(() => plannerData.selectedHour !== undefined ? plannerData.selectedHour : 9, [plannerData.selectedHour]);

    // Debounced search for planner additions
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery.trim().length > 0) {
                const results = searchTimezones(searchQuery);
                setSearchResults(results.slice(0, 5));
            } else {
                setSearchResults([]);
            }
        }, 150);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleAddCity = (timezoneData) => {
        if (cities.some((c) => c.timezone === timezoneData.timezone)) {
            alert('City already added to meeting planner.');
            return;
        }

        setPlannerData((prev) => ({
            ...prev,
            cities: [
                ...prev.cities,
                {
                    id: generateId(),
                    city: timezoneData.city,
                    country: timezoneData.country,
                    timezone: timezoneData.timezone,
                    utcOffset: timezoneData.utcOffset,
                },
            ],
        }));
        setSearchQuery('');
        setIsSearching(false);
    };

    const handleRemoveCity = (id) => {
        setPlannerData((prev) => ({
            ...prev,
            cities: prev.cities.filter((c) => c.id !== id),
        }));
    };

    const handleDateChange = (e) => {
        setPlannerData((prev) => ({
            ...prev,
            selectedDate: e.target.value,
        }));
    };

    const handleHourSelect = (hour) => {
        setPlannerData((prev) => ({
            ...prev,
            selectedHour: hour,
        }));
    };

    // Calculate converted local hour for any index (0 to 23) in a specific timezone
    const getHourTimeForCity = (baseHour, cityTimezone) => {
        try {
            const baseDate = new Date(`${selectedDate}T${String(baseHour).padStart(2, '0')}:00:00`);
            const hourStr = new Intl.DateTimeFormat('en-US', {
                timeZone: cityTimezone,
                hour: 'numeric',
                hour12: false,
            }).format(baseDate);
            return parseInt(hourStr, 10);
        } catch {
            return baseHour;
        }
    };

    const getFormattedTimeForCity = (baseHour, cityTimezone) => {
        try {
            const baseDate = new Date(`${selectedDate}T${String(baseHour).padStart(2, '0')}:00:00`);
            return new Intl.DateTimeFormat('en-US', {
                timeZone: cityTimezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: !is24Hour,
            }).format(baseDate);
        } catch {
            return '';
        }
    };

    // Calculate Best Overlap Hour Index (0 to 23)
    const bestOverlapHour = useMemo(() => {
        if (cities.length === 0) return 9;

        let bestH = 9;
        let maxScore = -999;

        for (let h = 0; h < 24; h++) {
            let score = 0;
            const baseDate = new Date(`${selectedDate}T${String(h).padStart(2, '0')}:00:00`);

            cities.forEach((city) => {
                try {
                    const hourStr = new Intl.DateTimeFormat('en-US', {
                        timeZone: city.timezone,
                        hour: 'numeric',
                        hour12: false,
                    }).format(baseDate);
                    const localHour = parseInt(hourStr, 10);

                    const status = getHourStatus(localHour);
                    if (status === 'working') score += 3;
                    else if (status === 'waking') score += 1;
                    else score -= 10; // Heavy penalty for sleep hours
                } catch {
                    score -= 5;
                }
            });

            if (score > maxScore) {
                maxScore = score;
                bestH = h;
            }
        }
        return bestH;
    }, [cities, selectedDate]);

    const handleCopyDetails = () => {
        if (cities.length === 0) return;

        const summary = cities
            .map((city) => `${city.city}: ${getFormattedTimeForCity(selectedHour, city.timezone)}`)
            .join(' | ');
        const detailsText = `📅 Meeting Schedule (${selectedDate})\n${summary}`;

        navigator.clipboard.writeText(detailsText);
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2000);
    };

    // Style colors for timeline grids
    const getTimelineBlockStyles = (hour) => {
        const status = getHourStatus(hour);
        if (status === 'working') {
            return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 dark:bg-emerald-950/40';
        }
        if (status === 'waking') {
            return 'bg-amber-500/10 text-amber-400 border-amber-500/20 dark:bg-amber-950/20';
        }
        return 'bg-black/20 text-dark-text-dim/60 border-dark-border/20 light:bg-black/5 light:text-light-text-dim/60';
    };

    const stats = {
        total: dashboardClocks.length,
        favorites: dashboardClocks.filter((c) => c.isFavorite).length,
        timezones: new Set(dashboardClocks.map((c) => c.timezone)).size,
        countries: new Set(dashboardClocks.map((c) => c.country)).size,
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <Header
                    title="📅 Meeting Planner"
                    subtitle="Coordinate team meetings across multiple timezones and calculate optimal overlaps."
                    stats={stats}
                    hideStatsCard
                />

                <div className="flex flex-wrap items-center gap-3">
                    {/* Date Input */}
                    <div className="relative">
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={handleDateChange}
                            className="rounded-xl border border-dark-border bg-dark-card px-4 py-2 text-sm text-dark-text outline-none focus:border-neon-green light:border-light-border light:bg-light-card light:text-light-text cursor-pointer"
                        />
                    </div>

                    {/* Add City Trigger */}
                    <button
                        onClick={() => setIsSearching(true)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border border-dark-border bg-dark-card hover:border-neon-green/30 text-dark-text transition-all light:border-light-border light:bg-light-card light:text-light-text"
                    >
                        <FiPlus /> Add City
                    </button>
                </div>
            </div>

            {/* City search dialog */}
            <AnimatePresence>
                {isSearching && (
                    <div
                        className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/85 backdrop-blur-sm"
                        onClick={() => setIsSearching(false)}
                    >
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="w-full max-w-md bg-dark-card border border-dark-border rounded-2xl p-4 light:bg-light-card light:border-light-border"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-sm font-semibold text-dark-text light:text-light-text">
                                    Add Location to Planner
                                </h3>
                                <button
                                    onClick={() => setIsSearching(false)}
                                    className="p-1 rounded-lg text-dark-text-dim hover:text-dark-text"
                                >
                                    <FiX className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="relative mb-3">
                                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-text-dim/60" />
                                <input
                                    type="text"
                                    placeholder="Search city, country, or timezone..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-black/10 border border-dark-border/40 text-dark-text focus:outline-none focus:border-neon-green light:bg-black/5 light:text-light-text"
                                />
                            </div>

                            {searchQuery.trim() && searchResults.length > 0 && (
                                <div className="space-y-1">
                                    {searchResults.map((result, index) => (
                                        <button
                                            key={`${result.timezone}-${index}`}
                                            onClick={() => handleAddCity(result)}
                                            className="w-full px-3 py-2 text-left rounded-lg text-xs hover:bg-white/5 transition-all flex items-center justify-between text-dark-text light:text-light-text light:hover:bg-black/5"
                                        >
                                            <div>
                                                <span className="font-semibold">{result.city}</span>, {result.country}
                                            </div>
                                            <span className="opacity-60 font-mono">{result.utcOffset}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {searchQuery.trim() && searchResults.length === 0 && (
                                <div className="text-center text-xs text-dark-text-dim p-4">
                                    No results found.
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {cities.length > 0 ? (
                <div className="space-y-6">
                    {/* Grid Layout of Timelines */}
                    <div className="rounded-2xl border border-dark-border bg-dark-card p-5 backdrop-blur-sm light:border-light-border light:bg-light-card overflow-x-auto space-y-4">
                        {cities.map((city, cIdx) => {
                            const isPrimary = cIdx === 0;

                            return (
                                <div key={city.id} className="flex items-center gap-4 min-w-[900px] py-1 border-b border-dark-border/10 pb-3 last:border-b-0 last:pb-0">
                                    {/* City Label */}
                                    <div className="w-44 flex-shrink-0 flex items-start justify-between pr-2">
                                        <div className="min-w-0">
                                            <div className="text-sm font-semibold text-dark-text light:text-light-text truncate">
                                                {city.city}
                                            </div>
                                            <div className="text-[10px] text-dark-text-dim light:text-light-text-dim font-mono truncate">
                                                {city.timezone}
                                            </div>
                                        </div>
                                        {/* Remove action */}
                                        <button
                                            onClick={() => handleRemoveCity(city.id)}
                                            className="p-1 rounded-lg text-dark-text-dim hover:text-red-400 hover:bg-white/5 transition-all"
                                            aria-label="Remove city"
                                        >
                                            <FiX className="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                    {/* 24-Hours Row */}
                                    <div className="flex-1 grid grid-cols-24 gap-1 select-none">
                                        {Array.from({ length: 24 }).map((_, hIndex) => {
                                            // Converted local hour block
                                            const convertedHour = getHourTimeForCity(hIndex, city.timezone);
                                            const formattedHourStr = convertedHour === 0 ? '12a' : convertedHour === 12 ? '12p' : convertedHour > 12 ? `${convertedHour - 12}p` : `${convertedHour}a`;

                                            const isSelected = selectedHour === hIndex;

                                            return (
                                                <button
                                                    key={hIndex}
                                                    onClick={() => handleHourSelect(hIndex)}
                                                    className={`h-11 rounded-lg border flex flex-col items-center justify-center transition-all ${getTimelineBlockStyles(
                                                        convertedHour
                                                    )} ${
                                                        isSelected
                                                            ? 'ring-2 ring-neon-green border-neon-green text-neon-green scale-105 z-10'
                                                            : 'hover:scale-102 hover:border-dark-border/80'
                                                    }`}
                                                >
                                                    <span className="text-[11px] font-bold font-mono">
                                                        {formattedHourStr}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Timeline Legend */}
                    <div className="flex flex-wrap gap-4 justify-center text-xs text-dark-text-dim light:text-light-text-dim">
                        <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-3.5 rounded bg-emerald-500/20 border border-emerald-500/30" />
                            <span>Working hours (9 AM - 5 PM)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-3.5 rounded bg-amber-500/10 border border-amber-500/20" />
                            <span>Waking hours (7 AM - 10 PM)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-3.5 rounded bg-black/20 border border-dark-border/20 light:bg-black/5" />
                            <span>Sleeping hours (10 PM - 7 AM)</span>
                        </div>
                    </div>

                    {/* Recommendations and Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Summary details */}
                        <div className="rounded-2xl border border-dark-border bg-dark-card p-6 backdrop-blur-sm light:border-light-border light:bg-light-card space-y-4">
                            <h3 className="text-lg font-semibold text-dark-text light:text-light-text flex items-center gap-2">
                                <FiClock className="text-neon-green" /> Meeting Summary
                            </h3>

                            <div className="space-y-2.5">
                                {cities.map((city) => (
                                    <div key={city.id} className="flex justify-between items-center text-sm border-b border-dark-border/10 pb-2 last:border-0 last:pb-0">
                                        <span className="font-medium text-dark-text light:text-light-text">
                                            {city.city}
                                        </span>
                                        <span className="font-mono text-neon-green">
                                            {getFormattedTimeForCity(selectedHour, city.timezone)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleCopyDetails}
                                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-neon-green text-black font-semibold hover:bg-neon-green-dark transition-all text-sm mt-4"
                            >
                                <FiCopy /> {copyFeedback ? 'Copied Details!' : 'Copy Meeting Details'}
                            </button>
                        </div>

                        {/* Best Overlap Calculation Card */}
                        <div className="rounded-2xl border border-dark-border bg-dark-card p-6 backdrop-blur-sm light:border-light-border light:bg-light-card flex flex-col justify-between">
                            <div className="space-y-3">
                                <h3 className="text-lg font-semibold text-dark-text light:text-light-text flex items-center gap-2">
                                    <FiAward className="text-neon-green" /> Best Overlap Optimization
                                </h3>
                                <p className="text-xs text-dark-text-dim light:text-light-text-dim leading-relaxed">
                                    Our optimizer scans all 24 hours of the selected date to identify the slot that maximizes overlap working hours (9 AM - 5 PM) across all selected timezones while completely avoiding late-night sleeping hours.
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-dark-border/20 light:border-light-border/20 flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] uppercase font-bold text-dark-text-dim/60 light:text-light-text-dim/60 tracking-wider">
                                        Optimal Meeting Slot
                                    </div>
                                    <div className="text-base font-bold text-neon-green mt-1 font-mono">
                                        Hour {bestOverlapHour}:00 ({getFormattedTimeForCity(bestOverlapHour, cities[0].timezone)})
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleHourSelect(bestOverlapHour)}
                                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-white/5 border border-dark-border hover:border-neon-green/30 text-dark-text light:bg-black/5 light:border-light-border light:text-light-text transition-all"
                                >
                                    Select Slot
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="p-12 text-center border border-dark-border border-dashed rounded-2xl text-dark-text-dim light:border-light-border light:text-light-text-dim">
                    Add cities to start coordinating timezone meeting slots.
                </div>
            )}
        </div>
    );
};

export default MeetingPlanner;
