import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiStar, FiGlobe } from 'react-icons/fi';

const Header = memo(({ title, subtitle, stats }) => {
    return (
        <motion.header
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10"
        >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

                {/* Left Section */}
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-dark-text light:text-light-text sm:text-5xl">
                        {title}
                    </h1>

                    {subtitle && (
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-dark-text-dim/70 light:text-light-text-dim/70 sm:text-base">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Right Section */}
                {stats && (
                    <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-dark-border/50 bg-dark-card/40 px-5 py-3 backdrop-blur-sm light:border-light-border/50 light:bg-light-card/40">

                        <div className="flex items-center gap-2">
                            <FiClock className="h-4 w-4 text-neon-green" />
                            <span className="text-sm font-medium text-dark-text light:text-light-text">
                                {stats.total}
                            </span>
                            <span className="text-sm text-dark-text-dim/60 light:text-light-text-dim/60">
                                Clocks
                            </span>
                        </div>

                        {stats.favorites > 0 && (
                            <div className="flex items-center gap-2">
                                <FiStar className="h-4 w-4 text-yellow-400" />
                                <span className="text-sm font-medium text-dark-text light:text-light-text">
                                    {stats.favorites}
                                </span>
                                <span className="text-sm text-dark-text-dim/60 light:text-light-text-dim/60">
                                    Favorites
                                </span>
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <FiGlobe className="h-4 w-4 text-sky-400" />
                            <span className="text-sm font-medium text-dark-text light:text-light-text">
                                {stats.timezones}
                            </span>
                            <span className="text-sm text-dark-text-dim/60 light:text-light-text-dim/60">
                                Timezones
                            </span>
                        </div>

                    </div>
                )}
            </div>
        </motion.header>
    );
});

Header.displayName = 'Header';

export default Header;