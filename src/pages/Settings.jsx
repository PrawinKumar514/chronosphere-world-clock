import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FiSun,
    FiMoon,
    FiSettings,
    FiRefreshCw,
    FiDownload,
    FiUpload,
    FiAlertTriangle,
} from 'react-icons/fi';

import Header from '../components/Header';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Settings = () => {
    const navigate = useNavigate();

    // Settings States
    const [theme, setTheme] = useLocalStorage('chronosphere-theme', 'dark');
    const [is24Hour, setIs24Hour] = useLocalStorage('chronosphere-24hour', false);
    const [showSeconds, setShowSeconds] = useLocalStorage('chronosphere-seconds', true);
    const [defaultPage, setDefaultPage] = useLocalStorage('chronosphere-default-page', 'home');
    const [animationsEnabled, setAnimationsEnabled] = useLocalStorage(
        'chronosphere-animations',
        typeof window !== 'undefined' ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches : true
    );

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, [setTheme]);

    const handleExportData = () => {
        try {
            const data = {};
            const keys = [
                'chronosphere-theme',
                'chronosphere-clocks',
                'chronosphere-favorites',
                'chronosphere-pinned',
                'chronosphere-view-mode',
                'chronosphere-24hour',
                'chronosphere-seconds',
                'chronosphere-default-page',
                'chronosphere-animations',
                'chronosphere-recent-searches',
                'chronosphere-meeting-planner',
            ];

            keys.forEach((key) => {
                const value = localStorage.getItem(key);
                if (value !== null) {
                    try {
                        data[key] = JSON.parse(value);
                    } catch {
                        data[key] = value;
                    }
                }
            });

            const blob = new Blob(
                [JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2)],
                { type: 'application/json' }
            );
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `chronosphere-backup-${Date.now()}.json`;
            link.click();
            URL.revokeObjectURL(url);
        } catch (error) {
            alert('Export failed: ' + error.message);
        }
    };

    const handleImportData = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target?.result);
                if (data && typeof data === 'object') {
                    Object.keys(data).forEach((key) => {
                        if (key !== 'exportedAt') {
                            localStorage.setItem(key, JSON.stringify(data[key]));
                        }
                    });

                    // Trigger storage event to sync all state
                    window.dispatchEvent(new Event('storage'));
                    alert('Data imported successfully! The application will reload.');
                    window.location.reload();
                } else {
                    alert('Invalid backup file structure.');
                }
            } catch (error) {
                alert('Import failed: ' + error.message);
            }
        };
        reader.readAsText(file);
    };

    const handleResetApp = () => {
        if (
            window.confirm(
                'Are you sure you want to reset all app settings, clocks, and favorites? This action cannot be undone.'
            )
        ) {
            localStorage.clear();
            alert('Application reset successfully!');
            window.location.reload();
        }
    };

    const stats = {
        total: 5,
        favorites: 5,
        timezones: 5,
        countries: 5,
    };

    return (
        <div className="space-y-8">
            <Header
                title="⚙️ Settings"
                subtitle="Configure application preferences, backup data, and customize layout parameters."
                stats={stats}
                hideStatsCard
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Visual Settings */}
                <div className="rounded-2xl border border-dark-border bg-dark-card p-6 backdrop-blur-sm light:border-light-border light:bg-light-card space-y-6">
                    <h3 className="text-lg font-semibold text-dark-text light:text-light-text flex items-center gap-2">
                        <FiSettings className="text-neon-green" /> Visual & Time Options
                    </h3>

                    {/* Theme Toggle */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Application Theme
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Toggle between light and dark modes
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dark-border bg-black/10 hover:border-neon-green/30 text-sm text-dark-text transition-all light:border-light-border light:bg-black/5 light:text-light-text"
                        >
                            {theme === 'dark' ? (
                                <>
                                    <FiSun className="text-amber-400" /> Light Mode
                                </>
                            ) : (
                                <>
                                    <FiMoon className="text-indigo-400" /> Dark Mode
                                </>
                            )}
                        </button>
                    </div>

                    {/* Time Format */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                24-Hour Time Format
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Use 24-hour notation instead of 12-hour AM/PM
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={is24Hour}
                                onChange={(e) => setIs24Hour(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-dark-border/80 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                    </div>

                    {/* Show Seconds */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Show Seconds
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Toggle displaying seconds on the clocks
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={showSeconds}
                                onChange={(e) => setShowSeconds(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-dark-border/80 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                    </div>

                    {/* Default Page */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Default Landing Page
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Choose which page opens by default
                            </div>
                        </div>
                        <select
                            value={defaultPage}
                            onChange={(e) => setDefaultPage(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-dark-border bg-dark-card text-sm text-dark-text outline-none focus:border-neon-green light:border-light-border light:bg-light-card light:text-light-text"
                        >
                            <option value="home">Home Dashboard</option>
                            <option value="favorites">Favorites Page</option>
                        </select>
                    </div>

                    {/* Animations */}
                    <div className="flex items-center justify-between py-2">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Enable UI Animations
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Toggle animations and transition effects
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={animationsEnabled}
                                onChange={(e) => setAnimationsEnabled(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-dark-border/80 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                    </div>
                </div>

                {/* Storage & Backup Settings */}
                <div className="rounded-2xl border border-dark-border bg-dark-card p-6 backdrop-blur-sm light:border-light-border light:bg-light-card space-y-6">
                    <h3 className="text-lg font-semibold text-dark-text light:text-light-text flex items-center gap-2">
                        <FiAlertTriangle className="text-red-400" /> Backup & Data Maintenance
                    </h3>

                    {/* Export */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Export Settings & Data
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Save settings, clocks, and favorites as JSON
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleExportData}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-border bg-black/10 hover:border-neon-green/30 text-sm text-dark-text transition-all light:border-light-border light:bg-black/5 light:text-light-text"
                        >
                            <FiDownload /> Export
                        </button>
                    </div>

                    {/* Import */}
                    <div className="flex items-center justify-between py-2 border-b border-dark-border/20 light:border-light-border/20">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text">
                                Import Settings & Data
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Upload a previously exported JSON backup
                            </div>
                        </div>
                        <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-border bg-black/10 hover:border-neon-green/30 text-sm text-dark-text transition-all cursor-pointer light:border-light-border light:bg-black/5 light:text-light-text">
                            <FiUpload /> Import
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleImportData}
                                className="hidden"
                            />
                        </label>
                    </div>

                    {/* Reset Application */}
                    <div className="flex items-center justify-between py-2">
                        <div>
                            <div className="text-sm font-medium text-dark-text light:text-light-text text-red-400">
                                Reset Application
                            </div>
                            <div className="text-xs text-dark-text-dim light:text-light-text-dim">
                                Clear all data and reset to defaults
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleResetApp}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 text-sm text-red-400 transition-all"
                        >
                            <FiRefreshCw /> Reset All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
