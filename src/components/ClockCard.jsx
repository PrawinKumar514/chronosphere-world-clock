import React, { useState, useEffect, useRef, memo } from 'react';
import { motion } from 'framer-motion';
import {
    FiStar,
    FiTrash2,
    FiCopy,
    FiMaximize2,
    FiMinimize2,
    FiMapPin,
    FiGlobe,
} from 'react-icons/fi';
import { BsPinAngle, BsPinAngleFill } from 'react-icons/bs';
import DigitalClock from './DigitalClock';
import AnalogClock from './AnalogClock';
import WeatherCard from './WeatherCard';
import TimeDifference from './TimeDifference';
import FavoriteButton from './FavoriteButton';
import TimezoneInfo from './TimezoneInfo';
import { useClock } from '../hooks/useClock';

const ClockCard = memo(
    ({
        clock,
        onDelete,
        onToggleFavorite,
        onTogglePin,
        onToggleView,
        isFavorite,
        isPinned,
        viewMode = 'digital',
        index,
        isSelected = false,
        onSelectToggle = null,
    }) => {
        const [isFullscreen, setIsFullscreen] = useState(false);
        const [showCopyFeedback, setShowCopyFeedback] = useState(false);
        const cardRef = useRef(null);

        const { time, date, day, timezone, utcOffset, isDay, isDST, is24Hour } = useClock(
            clock.timezone,
            clock.is24Hour
        );

        useEffect(() => {
            const handleKeyDown = (e) => {
                if (e.key === 'Escape' && isFullscreen) {
                    setIsFullscreen(false);
                }
            };
            window.addEventListener('keydown', handleKeyDown);
            return () => window.removeEventListener('keydown', handleKeyDown);
        }, [isFullscreen]);

        const handleCopyTime = () => {
            const timeStr = new Date().toLocaleString('en-US', {
                timeZone: clock.timezone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: !is24Hour,
            });
            navigator.clipboard.writeText(
                `${clock.city} ${timeStr} (${clock.timezone})`
            );
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        };

        const handleFullscreen = () => {
            if (!document.fullscreenElement) {
                cardRef.current?.requestFullscreen?.();
                setIsFullscreen(true);
            } else {
                document.exitFullscreen?.();
                setIsFullscreen(false);
            }
        };

        useEffect(() => {
            const onFullscreenChange = () => {
                setIsFullscreen(!!document.fullscreenElement);
            };
            document.addEventListener('fullscreenchange', onFullscreenChange);
            return () =>
                document.removeEventListener(
                    'fullscreenchange',
                    onFullscreenChange
                );
        }, []);

        return (
            <motion.div
                ref={cardRef}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.3, delay: (index % 6) * 0.05 }}
                className={`relative rounded-2xl bg-dark-card border border-dark-border backdrop-blur-sm p-5 shadow-card hover:shadow-neon transition-all duration-300 group light:bg-light-card light:border-light-border light:shadow-glass-light ${
                    isFullscreen
                        ? 'fixed inset-0 z-[100] rounded-none flex items-center justify-center bg-dark-bg/95'
                        : ''
                } ${isPinned ? 'border-neon-green/30' : ''}`}
                whileHover={{
                    y: -4,
                    transition: { duration: 0.2 },
                }}
            >
                {/* Pin indicator */}
                {isPinned && (
                    <div className="absolute -top-1 -right-1">
                        <div className="w-2 h-2 rounded-full bg-neon-green animate-glow-pulse" />
                    </div>
                )}

                {/* Card header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-dark-text truncate light:text-light-text flex items-center gap-2">
                            {onSelectToggle && (
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={onSelectToggle}
                                    className="h-4 w-4 rounded border-dark-border text-neon-green bg-dark-card focus:ring-neon-green/30 cursor-pointer"
                                />
                            )}
                            <span>{clock.city}</span>
                            <span className="text-xs font-normal text-dark-text-dim/80 light:text-light-text-dim/80">
                                {isDay ? '☀ Day' : '🌙 Night'}
                            </span>
                            {isDST && (
                                <span className="text-[10px] bg-neon-green/10 text-neon-green border border-neon-green/20 px-1.5 py-0.5 rounded-full font-mono font-semibold">
                                    DST
                                </span>
                            )}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-dark-text-dim light:text-light-text-dim">
                            <FiMapPin className="w-3 h-3" />
                            <span>{clock.country}</span>
                            <span className="w-1 h-1 rounded-full bg-dark-text-dim/30 light:bg-light-text-dim/30" />
                            <FiGlobe className="w-3 h-3" />
                            <span>{clock.timezone}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 ml-2">
                        <FavoriteButton
                            isFavorite={isFavorite}
                            onClick={() => onToggleFavorite(clock.id)}
                            size="sm"
                        />
                        <button
                            onClick={() => onTogglePin(clock.id)}
                            className={`p-1.5 rounded-lg transition-colors ${
                                isPinned
                                    ? 'text-neon-green bg-neon-green/10'
                                    : 'text-dark-text-dim hover:text-dark-text hover:bg-white/5 light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5'
                            }`}
                            aria-label={isPinned ? 'Unpin clock' : 'Pin clock'}
                        >
                            {isPinned ? (
                                <BsPinAngleFill className="w-4 h-4" />
                            ) : (
                                <BsPinAngle className="w-4 h-4" />
                            )}
                        </button>
                        <button
                            onClick={() => onDelete(clock.id)}
                            className="p-1.5 rounded-lg text-dark-text-dim hover:text-red-400 hover:bg-red-500/10 transition-colors light:text-light-text-dim light:hover:text-red-500 light:hover:bg-red-500/10"
                            aria-label="Delete clock"
                        >
                            <FiTrash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Clock display */}
                <div className="cursor-pointer">
                    {viewMode === 'digital' && (
    <DigitalClock
        time={time}
        date={date}
        day={day}
        timezone={timezone}
        utcOffset={utcOffset}
        is24Hour={is24Hour}
        size={isFullscreen ? 'xl' : 'md'}
    />
)}

{viewMode === 'analog' && (
    <AnalogClock
        timezone={clock.timezone}
        size={isFullscreen ? 'xl' : 'md'}
    />
)}

{viewMode === 'both' && (
    <>
        <DigitalClock
            time={time}
            date={date}
            day={day}
            timezone={timezone}
            utcOffset={utcOffset}
            is24Hour={is24Hour}
            size={isFullscreen ? 'xl' : 'md'}
        />

        <div className="mt-4 flex justify-center">
            <AnalogClock
                timezone={clock.timezone}
                size={isFullscreen ? 'xl' : 'md'}
            />
        </div>
    </>
)}
                </div>

                {/* Time difference & weather */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <TimeDifference timezone={clock.timezone} />
                    <WeatherCard timezone={clock.timezone} compact />
                </div>

                {/* Timezone info */}
                <TimezoneInfo timezone={clock.timezone} compact />

                {/* Bottom actions */}
                <div className="mt-3 pt-3 border-t border-dark-border/30 flex items-center justify-between light:border-light-border/30">
                    <button
                        onClick={handleCopyTime}
                        className="text-xs text-dark-text-dim hover:text-neon-green transition-colors flex items-center gap-1.5 light:text-light-text-dim light:hover:text-neon-green"
                        aria-label="Copy current time"
                    >
                        <FiCopy className="w-3.5 h-3.5" />
                        {showCopyFeedback ? 'Copied!' : 'Copy Time'}
                    </button>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] text-dark-text-dim/50 light:text-light-text-dim/50">
    {viewMode === 'digital'
        ? 'Digital'
        : viewMode === 'analog'
        ? 'Analog'
        : 'Digital + Analog'}
</span>
                        <button
                            onClick={handleFullscreen}
                            className="p-1 rounded-lg text-dark-text-dim hover:text-dark-text hover:bg-white/5 transition-colors light:text-light-text-dim light:hover:text-light-text light:hover:bg-black/5"
                            aria-label={
                                isFullscreen ? 'Exit fullscreen' : 'Fullscreen'
                            }
                        >
                            {isFullscreen ? (
                                <FiMinimize2 className="w-3.5 h-3.5" />
                            ) : (
                                <FiMaximize2 className="w-3.5 h-3.5" />
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>
        );
    }
);

ClockCard.displayName = 'ClockCard';

export default ClockCard;