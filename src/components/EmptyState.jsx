import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiClock } from 'react-icons/fi';

const EmptyState = ({
    onAdd,
    title = 'No World Clocks Yet',
    description = 'Start building your personal world time dashboard by adding your first city.',
}) => {
    return (
        <motion.section
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.5,
            }}
            className="flex flex-col items-center justify-center py-20 px-6 text-center"
        >
            {/* Animated Icon */}
            <motion.div
                animate={{
                    rotate: [0, -8, 8, -8, 0],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                }}
                className="
                    flex
                    h-24
                    w-24
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-neon-green/20
                    bg-dark-card
                    shadow-neon
                    light:bg-light-card
                    light:border-light-border
                "
            >
                <FiClock className="h-12 w-12 text-neon-green" />
            </motion.div>

            {/* Title */}
            <h2 className="mt-8 text-2xl font-bold text-dark-text light:text-light-text">
                {title}
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-md text-sm leading-6 text-dark-text-dim/70 light:text-light-text-dim/70">
                {description}
            </p>

            {/* Button */}
            {onAdd && (
                <motion.button
                    whileHover={{
                        scale: 1.05,
                    }}
                    whileTap={{
                        scale: 0.95,
                    }}
                    onClick={onAdd}
                    className="
                        mt-8
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-neon-green
                        px-6
                        py-3
                        font-semibold
                        text-black
                        shadow-neon
                        transition-all
                        duration-300
                        hover:bg-neon-green/90
                    "
                >
                    <FiPlus className="h-5 w-5" />
                    Add Your First Clock
                </motion.button>
            )}
        </motion.section>
    );
};

export default EmptyState;