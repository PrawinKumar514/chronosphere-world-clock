import React, { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    FiClock,
    FiStar,
    FiGlobe,
    FiTrendingUp,
} from 'react-icons/fi';

const StatsPanel = memo(({ clocks = [], favorites = [] }) => {
    const stats = useMemo(() => {
        const countries = new Set(clocks.map((clock) => clock.country));

        return {
            total: clocks.length,
            favorites: favorites.length,
            timezones: clocks.length,
            uniqueCountries: countries.size,
        };
    }, [clocks, favorites]);

    const statItems = [
        {
            label: 'Clocks',
            value: stats.total,
            icon: FiClock,
            color: 'text-neon-green',
        },
        {
            label: 'Favorites',
            value: stats.favorites,
            icon: FiStar,
            color: 'text-yellow-400',
        },
        {
            label: 'Countries',
            value: stats.uniqueCountries,
            icon: FiGlobe,
            color: 'text-sky-400',
        },
        {
            label: 'Timezones',
            value: stats.timezones,
            icon: FiTrendingUp,
            color: 'text-violet-400',
        },
    ];

    return (
        <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
            {statItems.map((item, index) => {
                const Icon = item.icon;

                return (
                    <motion.div
                        key={item.label}
                        initial={{
                            opacity: 0,
                            scale: 0.9,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            delay: index * 0.08,
                        }}
                        whileHover={{
                            y: -4,
                            scale: 1.02,
                        }}
                        className="
                            rounded-2xl
                            border
                            border-dark-border
                            bg-dark-card
                            p-5
                            backdrop-blur-sm
                            transition-all
                            duration-300
                            hover:border-neon-green/20
                            hover:shadow-neon
                            light:border-light-border
                            light:bg-light-card
                        "
                    >
                        <div className="flex items-center justify-between">
                            <Icon
                                className={`h-6 w-6 ${item.color}`}
                            />

                            <span className="text-xs uppercase tracking-wider text-dark-text-dim/60 light:text-light-text-dim/60">
                                {item.label}
                            </span>
                        </div>

                        <div className="mt-4 text-3xl font-bold text-dark-text light:text-light-text">
                            {item.value}
                        </div>
                    </motion.div>
                );
            })}
        </motion.section>
    );
});

StatsPanel.displayName = 'StatsPanel';

export default StatsPanel;