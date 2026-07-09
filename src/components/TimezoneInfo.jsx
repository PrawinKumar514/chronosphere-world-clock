import React, { memo, useMemo } from 'react';
import {
    FiGlobe,
    FiMapPin,
    FiClock,
} from 'react-icons/fi';

const TimezoneInfo = memo(({ timezone, compact = false }) => {
    const timezoneData = useMemo(() => {
        if (!timezone) return null;

        const parts = timezone.split('/');

        const region = parts[0] || '';

        const city =
            parts
                .slice(1)
                .join(' / ')
                .replace(/_/g, ' ') || timezone;

        return {
            region,
            city,
            full: timezone.replace(/_/g, ' '),
        };
    }, [timezone]);

    if (!timezoneData) return null;

    if (compact) {
        return (
            <div className="mt-2 flex items-center gap-2 text-[11px] text-dark-text-dim/50 light:text-light-text-dim/50">

                <FiGlobe className="h-3 w-3 text-neon-green/70" />

                <span>{timezoneData.region}</span>

                <span className="h-1 w-1 rounded-full bg-dark-text-dim/30 light:bg-light-text-dim/30" />

                <span className="truncate">
                    {timezoneData.city}
                </span>

            </div>
        );
    }

    return (
        <div
            className="
                mt-3
                rounded-xl
                border
                border-dark-border/40
                bg-dark-card/40
                p-4
                backdrop-blur-sm
                light:border-light-border/40
                light:bg-light-card/40
            "
        >
            <div className="flex flex-wrap items-center gap-4 text-sm">

                <div className="flex items-center gap-2 text-dark-text-dim light:text-light-text-dim">
                    <FiMapPin className="h-4 w-4 text-neon-green" />
                    <span>{timezoneData.city}</span>
                </div>

                <div className="hidden h-4 w-px bg-dark-border/40 sm:block light:bg-light-border/40" />

                <div className="flex items-center gap-2 text-dark-text-dim light:text-light-text-dim">
                    <FiGlobe className="h-4 w-4 text-sky-400" />
                    <span>{timezoneData.region}</span>
                </div>

                <div className="hidden h-4 w-px bg-dark-border/40 sm:block light:bg-light-border/40" />

                <div className="flex items-center gap-2 font-mono text-xs text-dark-text-dim/80 light:text-light-text-dim/80">
                    <FiClock className="h-4 w-4 text-violet-400" />
                    <span>{timezoneData.full}</span>
                </div>

            </div>
        </div>
    );
});

TimezoneInfo.displayName = 'TimezoneInfo';

export default TimezoneInfo;