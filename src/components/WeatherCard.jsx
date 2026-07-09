import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiWind } from 'react-icons/fi';

import {
    fetchWeather,
    getWeatherIcon,
} from '../utils/weather';

const WeatherCard = memo(({ timezone, compact = false }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;

        let intervalId;

        const loadWeather = async () => {
            try {
                setLoading(true);

                const data = await fetchWeather(timezone);

                if (mounted) {
                    setWeather(data);
                    setError(null);
                }
            } catch (err) {
                if (mounted) {
                    setError(
                        err?.message ||
                            'Unable to fetch weather.'
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        loadWeather();

        intervalId = setInterval(
            loadWeather,
            30 * 60 * 1000
        );

        return () => {
            mounted = false;
            clearInterval(intervalId);
        };
    }, [timezone]);

    if (loading) {
        return (
            <div
                className={`animate-pulse ${
                    compact
                        ? 'flex items-center gap-2'
                        : 'p-3'
                }`}
            >
                <div className="w-6 h-6 rounded-full bg-dark-border/50 light:bg-light-border/50" />

                <div
                    className={`h-3 rounded bg-dark-border/50 light:bg-light-border/50 ${
                        compact ? 'w-12' : 'w-20'
                    }`}
                />
            </div>
        );
    }

    if (error || !weather) {
        return (
            <div className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50">
                {compact
                    ? '—'
                    : 'Weather unavailable'}
            </div>
        );
    }

    const IconComponent = getWeatherIcon(
        weather.condition
    );

    if (compact) {
        return (
            <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5 text-sm">
                    <IconComponent className="w-4 h-4 text-neon-green/70" />
                    <span className="font-mono text-dark-text light:text-light-text font-semibold">
                        {weather.temperature}°
                    </span>
                    <span className="text-xs text-dark-text-dim/60 light:text-light-text-dim/60">
                        {weather.condition}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-dark-text-dim/40 light:text-light-text-dim/40 font-mono">
                    <span className="flex items-center gap-0.5">
                        <FiDroplet className="w-2.5 h-2.5" /> {weather.humidity}%
                    </span>
                    <span className="flex items-center gap-0.5">
                        <FiWind className="w-2.5 h-2.5" /> {weather.windSpeed} km/h
                    </span>
                    {weather.lastUpdated && (
                        <span>
                            Updated: {weather.lastUpdated}
                        </span>
                    )}
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 10,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.3,
            }}
            className="rounded-xl border border-dark-border bg-dark-card p-4 light:border-light-border light:bg-light-card"
        >
            <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <IconComponent className="w-8 h-8 text-neon-green" />

                    <div>

                        <div className="text-2xl font-bold text-dark-text light:text-light-text">
                            {weather.temperature}°
                        </div>

                        <div className="text-sm text-dark-text-dim light:text-light-text-dim">
                            {weather.condition}
                        </div>

                    </div>

                </div>

                <div className="flex flex-col items-end gap-1 text-sm text-dark-text-dim light:text-light-text-dim">

                    <div className="flex items-center gap-1.5">
                        <FiDroplet className="w-3.5 h-3.5" />
                        <span>
                            {weather.humidity}%
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <FiWind className="w-3.5 h-3.5" />
                        <span>
                            {weather.windSpeed} km/h
                        </span>
                    </div>

                </div>

            </div>

            {weather.lastUpdated && (
                <div className="mt-2 text-[10px] text-right text-dark-text-dim/30 light:text-light-text-dim/30 font-mono">
                    Last updated: {weather.lastUpdated}
                </div>
            )}
        </motion.div>
    );
});

WeatherCard.displayName = 'WeatherCard';

export default WeatherCard;