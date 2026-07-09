import React, { memo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

const DigitalClock = memo(
    ({ time, date, day, timezone, utcOffset, is24Hour, size = 'md' }) => {
        const [prevTime, setPrevTime] = useState(time);

        useEffect(() => {
            if (time !== prevTime) {
                setPrevTime(time);
            }
        }, [time, prevTime]);

        const sizeClasses = {
            sm: 'text-2xl',
            md: 'text-4xl sm:text-5xl',
            lg: 'text-6xl sm:text-7xl',
            xl: 'text-8xl sm:text-9xl',
        };

        const dateSizeClasses = {
            sm: 'text-xs',
            md: 'text-sm',
            lg: 'text-base',
            xl: 'text-xl',
        };

        if (!time) {
            return (
                <div className="flex items-center justify-center py-4">
                    <div className="animate-pulse text-dark-text-dim/50 light:text-light-text-dim/50">
                        <FiClock className="w-8 h-8" />
                    </div>
                </div>
            );
        }

        const timeStr = time;
        const dateStr = date || '';
        const dayStr = day || '';
        const offsetStr = utcOffset || '';

        return (
            <div className="font-mono">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={timeStr}
                        initial={{ opacity: 0.6, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.15 }}
                        className={`${sizeClasses[size]} font-bold tracking-tight text-neon-green glow-text`}
                        style={{
                            textShadow:
                                '0 0 20px rgba(0, 255, 136, 0.15), 0 0 40px rgba(0, 255, 136, 0.05)',
                        }}
                    >
                        {timeStr}
                    </motion.div>
                </AnimatePresence>

                <div
                    className={`${dateSizeClasses[size]} text-dark-text-dim/70 mt-1 flex flex-wrap items-center gap-2 light:text-light-text-dim/70`}
                >
                    <span>{dateStr}</span>
                    <span className="w-1 h-1 rounded-full bg-dark-text-dim/30 light:bg-light-text-dim/30" />
                    <span>{dayStr}</span>
                    {offsetStr && (
                        <>
                            <span className="w-1 h-1 rounded-full bg-dark-text-dim/30 light:bg-light-text-dim/30" />
                            <span className="text-neon-green/70 text-xs font-mono">
                                {offsetStr}
                            </span>
                        </>
                    )}
                    <span className="text-[10px] text-dark-text-dim/40 ml-auto light:text-light-text-dim/40">
                        {timezone?.split('/').pop()}
                    </span>
                </div>
            </div>
        );
    }
);

DigitalClock.displayName = 'DigitalClock';

export default DigitalClock;