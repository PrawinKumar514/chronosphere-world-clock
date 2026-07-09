import React, { useContext, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggle = memo(() => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    const isDark = theme === 'dark';

    return (
        <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            whileHover={{
                scale: 1.05,
            }}
            whileTap={{
                scale: 0.9,
            }}
            transition={{
                duration: 0.2,
            }}
            className="
                relative
                p-2
                rounded-xl
                border
                border-dark-border
                bg-dark-card
                text-dark-text-dim
                hover:text-dark-text
                hover:border-neon-green/30
                hover:shadow-neon
                transition-all
                duration-300

                focus:outline-none
                focus:ring-2
                focus:ring-neon-green/30

                light:bg-light-card
                light:border-light-border
                light:text-light-text-dim
                light:hover:text-light-text
            "
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={theme}
                    initial={{
                        rotate: -180,
                        opacity: 0,
                        scale: 0.8,
                    }}
                    animate={{
                        rotate: 0,
                        opacity: 1,
                        scale: 1,
                    }}
                    exit={{
                        rotate: 180,
                        opacity: 0,
                        scale: 0.8,
                    }}
                    transition={{
                        duration: 0.35,
                    }}
                    className="flex items-center justify-center"
                >
                    {isDark ? (
                        <FiMoon className="w-5 h-5" />
                    ) : (
                        <FiSun className="w-5 h-5 text-amber-400" />
                    )}
                </motion.div>
            </AnimatePresence>

            <span className="sr-only">
                {isDark
                    ? 'Switch to light mode'
                    : 'Switch to dark mode'}
            </span>
        </motion.button>
    );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;