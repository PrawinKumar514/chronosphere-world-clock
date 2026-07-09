import React, { memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

import { getTimeDifference } from '../utils/timezone';

const TimeDifference = memo(({ timezone }) => {
    const [difference, setDifference] = useState({
        hours: 0,
        label: 'Same time',
    });

    useEffect(() => {
        const updateDifference = () => {
            setDifference(getTimeDifference(timezone));
        };

        updateDifference();

        const interval = setInterval(updateDifference, 60000);

        return () => clearInterval(interval);
    }, [timezone]);

    const { hours, label } = difference;

    const getColor = () => {
        if (hours === 0) return 'text-neon-green';

        if (hours > 0) return 'text-emerald-400';

        return 'text-rose-400';
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center gap-1.5 text-sm font-mono ${getColor()}`}
        >
            <FiClock className="w-3.5 h-3.5" />

            <span>{label}</span>

            {hours !== 0 && (
                <span className="text-[10px] text-dark-text-dim/40 light:text-light-text-dim/40">
                    {hours > 0 ? 'ahead' : 'behind'}
                </span>
            )}
        </motion.div>
    );
});

TimeDifference.displayName = 'TimeDifference';

export default TimeDifference;