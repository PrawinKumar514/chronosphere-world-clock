import React, { memo } from 'react';
import { motion } from 'framer-motion';
import {
    FiGrid,
    FiList,
    FiAlignLeft,
    FiPlus,
} from 'react-icons/fi';

const ClockControls = memo(
    ({
        viewMode = 'digital',
        onViewChange,
        sortBy = 'default',
        onSortChange,
        onAddClock,
        is24Hour = false,
        onToggle24Hour,
        showSeconds = true,
        onToggleSeconds,
    }) => {
        const viewOptions = [
            {
                value: 'digital',
                label: 'Digital',
                icon: FiGrid,
            },
            {
                value: 'analog',
                label: 'Analog',
                icon: FiList,
            },
            {
                value: 'both',
                label: 'Both',
                icon: FiAlignLeft,
            },
        ];

        const sortOptions = [
            {
                value: 'default',
                label: 'Default',
            },
            {
                value: 'alphabetical',
                label: 'A → Z',
            },
            {
                value: 'timezone',
                label: 'Timezone',
            },
        ];

        return (
            <div
                className="
                    mb-8
                    flex
                    flex-wrap
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-dark-border
                    bg-dark-card
                    p-4
                    backdrop-blur-sm
                    light:border-light-border
                    light:bg-light-card
                "
            >
                {/* View Mode */}
                <div className="flex items-center gap-1 rounded-xl bg-black/10 p-1 light:bg-black/5">
                    {viewOptions.map((option) => {
                        const Icon = option.icon;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() =>
                                    onViewChange(option.value)
                                }
                                aria-label={`Switch to ${option.label} view`}
                                aria-pressed={
                                    viewMode === option.value
                                }
                                className={`
                                    rounded-lg
                                    p-2
                                    transition-all
                                    duration-200
                                    ${
                                        viewMode === option.value
                                            ? 'bg-neon-green/10 text-neon-green shadow-neon'
                                            : 'text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text'
                                    }
                                `}
                            >
                                <Icon className="h-4 w-4" />
                            </button>
                        );
                    })}
                </div>

                <div className="hidden h-7 w-px bg-dark-border/40 sm:block light:bg-light-border/40" />

                {/* Sort */}
                <div className="flex items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-dark-text-dim/60 light:text-light-text-dim/60">
                        Sort
                    </span>

                    <select
                        value={sortBy}
                        onChange={(e) =>
                            onSortChange(e.target.value)
                        }
                        className="
                            rounded-lg
                            border
                            border-dark-border
                            bg-transparent
                            px-3
                            py-2
                            text-sm
                            text-dark-text
                            outline-none
                            transition-all
                            focus:border-neon-green
                            light:border-light-border
                            light:text-light-text
                        "
                    >
                        {sortOptions.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="hidden h-7 w-px bg-dark-border/40 sm:block light:bg-light-border/40" />

                {/* 24 Hour */}
                <button
                    type="button"
                    onClick={onToggle24Hour}
                    aria-pressed={is24Hour}
                    className={`
                        rounded-lg
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        transition-all
                        duration-200
                        ${
                            is24Hour
                                ? 'border border-neon-green/30 bg-neon-green/10 text-neon-green'
                                : 'text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text'
                        }
                    `}
                >
                    24H
                </button>

                {/* Seconds */}
                <button
                    type="button"
                    onClick={onToggleSeconds}
                    aria-pressed={showSeconds}
                    className={`
                        rounded-lg
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        transition-all
                        duration-200
                        ${
                            showSeconds
                                ? 'border border-neon-green/30 bg-neon-green/10 text-neon-green'
                                : 'text-dark-text-dim hover:bg-white/5 hover:text-dark-text light:text-light-text-dim light:hover:bg-black/5 light:hover:text-light-text'
                        }
                    `}
                >
                    Seconds
                </button>

                <div className="flex-1" />

                {/* Add Clock */}
                <motion.button
                    type="button"
                    onClick={onAddClock}
                    whileHover={{
                        scale: 1.03,
                    }}
                    whileTap={{
                        scale: 0.96,
                    }}
                    className="
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-neon-green
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-black
                        shadow-neon
                        transition-all
                        duration-300
                        hover:bg-neon-green/90
                    "
                >
                    <FiPlus className="h-4 w-4" />
                    Add Clock
                </motion.button>
            </div>
        );
    }
);

ClockControls.displayName = 'ClockControls';

export default ClockControls;