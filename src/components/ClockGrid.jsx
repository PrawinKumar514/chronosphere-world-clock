import React, { memo, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';

import ClockCard from './ClockCard';
import EmptyState from './EmptyState';

const ClockGrid = memo(
    ({
        clocks = [],
        onDelete,
        onToggleFavorite,
        onTogglePin,
        onToggleView,
        favorites = [],
        pinned = [],
        viewMode = 'digital',
        loading = false,
        selectedIds = [],
        onSelectToggle = null,
    }) => {
        const sortedClocks = useMemo(() => {
            return [...clocks].sort((a, b) => {
                const aPinned = pinned.includes(a.id);
                const bPinned = pinned.includes(b.id);

                if (aPinned !== bPinned) {
                    return (bPinned ? 1 : 0) - (aPinned ? 1 : 0);
                }

                return 0;
            });
        }, [clocks, pinned]);

        if (loading) {
            return (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-2xl border border-dark-border bg-dark-card p-5 light:border-light-border light:bg-light-card"
                        >
                            <div className="mb-4 h-6 w-32 rounded bg-dark-border/50 light:bg-light-border/50" />

                            <div className="mb-3 h-12 w-full rounded bg-dark-border/50 light:bg-light-border/50" />

                            <div className="mb-4 h-4 w-24 rounded bg-dark-border/50 light:bg-light-border/50" />

                            <div className="flex justify-between">
                                <div className="h-4 w-16 rounded bg-dark-border/40 light:bg-light-border/40" />
                                <div className="h-4 w-12 rounded bg-dark-border/40 light:bg-light-border/40" />
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        if (sortedClocks.length === 0) {
            return (
                <EmptyState
                    title="No World Clocks Yet"
                    description="Search for any city or timezone above to build your personal world clock dashboard."
                />
            );
        }

        return (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence>
                    {sortedClocks.map((clock, index) => (
                        <ClockCard
                            key={clock.id}
                            clock={clock}
                            index={index}
                            onDelete={onDelete}
                            onToggleFavorite={onToggleFavorite}
                            onTogglePin={onTogglePin}
                            onToggleView={onToggleView}
                            isFavorite={favorites.includes(clock.id)}
                            isPinned={pinned.includes(clock.id)}
                            viewMode={viewMode}
                            isSelected={selectedIds.includes(clock.id)}
                            onSelectToggle={onSelectToggle ? () => onSelectToggle(clock.id) : null}
                        />
                    ))}
                </AnimatePresence>
            </div>
        );
    }
);

ClockGrid.displayName = 'ClockGrid';

export default ClockGrid;