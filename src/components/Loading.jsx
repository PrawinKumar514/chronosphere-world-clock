import React from 'react';
import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

const Loading = ({ message = 'Synchronizing world clocks...' }) => {
    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6">

            {/* Animated Clock */}
            <motion.div
                animate={{
                    rotate: 360,
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    rotate: {
                        repeat: Infinity,
                        duration: 2,
                        ease: 'linear',
                    },
                    scale: {
                        repeat: Infinity,
                        duration: 1.5,
                    },
                }}
                className="
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-neon-green/30
                    bg-dark-card
                    shadow-neon
                "
            >
                <FiClock className="h-10 w-10 text-neon-green" />
            </motion.div>

            {/* App Name */}
            <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="
                    text-xl
                    font-bold
                    tracking-widest
                    text-neon-green
                "
            >
                CHRONOSPHERE
            </motion.h2>

            {/* Loading Text */}
            <motion.p
                animate={{
                    opacity: [0.4, 1, 0.4],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 1.5,
                }}
                className="
                    text-sm
                    text-dark-text-dim/70
                    light:text-light-text-dim/70
                "
            >
                {message}
            </motion.p>

            {/* Progress Bar */}
            <div className="h-1 w-52 overflow-hidden rounded-full bg-dark-border light:bg-light-border">
                <motion.div
                    className="h-full rounded-full bg-neon-green"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.4,
                        ease: 'linear',
                    }}
                />
            </div>

        </div>
    );
};

export default Loading;