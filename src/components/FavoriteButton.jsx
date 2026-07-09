import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const FavoriteButton = memo(
    ({ isFavorite, onClick, size = 'md' }) => {
        const sizeClasses = {
            sm: 'p-1.5',
            md: 'p-2',
            lg: 'p-2.5',
        };

        const iconSize = {
            sm: 'w-3.5 h-3.5',
            md: 'w-4 h-4',
            lg: 'w-5 h-5',
        };

        return (
            <motion.button
                type="button"
                onClick={onClick}
                aria-pressed={isFavorite}
                whileHover={{
                    scale: 1.08,
                }}
                whileTap={{
                    scale: 0.88,
                }}
                transition={{
                    duration: 0.18,
                }}
                aria-label={
                    isFavorite
                        ? 'Remove from favorites'
                        : 'Add to favorites'
                }
                className={`
                    ${sizeClasses[size]}
                    rounded-xl
                    transition-all
                    duration-300
                    focus:outline-none
                    focus:ring-2
                    focus:ring-yellow-400/30

                    ${
                        isFavorite
                            ? 'bg-yellow-400/10 text-yellow-400 shadow-[0_0_18px_rgba(250,204,21,0.18)]'
                            : 'text-dark-text-dim hover:bg-yellow-400/10 hover:text-yellow-400 light:text-light-text-dim'
                    }
                `}
            >
                <motion.div
                    key={isFavorite ? 'filled' : 'outline'}
                    initial={{
                        scale: 0.6,
                        rotate: -30,
                        opacity: 0,
                    }}
                    animate={{
                        scale: 1,
                        rotate: 0,
                        opacity: 1,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                >
                    {isFavorite ? (
    <FiStar
        className={`${iconSize[size]} fill-yellow-400`}
    />
) : (
    <FiStar
        className={iconSize[size]}
    />
)}
                </motion.div>
            </motion.button>
        );
    }
);

FavoriteButton.displayName = 'FavoriteButton';

export default FavoriteButton;