import { useState, useEffect, useCallback } from 'react';
import { getTimezoneOffset } from '../utils/timezone';

export const useClock = (timezone, is24Hour = false) => {
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');
    const [day, setDay] = useState('');
    const [utcOffset, setUtcOffset] = useState('');
    const [isDay, setIsDay] = useState(true);
    const [isDST, setIsDST] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const updateClock = useCallback(() => {
        try {
            const now = new Date();
            const options = {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: !is24Hour,
            };

            const timeStr = now.toLocaleTimeString('en-US', options);

            const dateOptions = {
                timeZone: timezone,
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            };
            const dateStr = now.toLocaleDateString('en-US', dateOptions);

            const dayOptions = {
                timeZone: timezone,
                weekday: 'long',
            };
            const dayStr = now.toLocaleDateString('en-US', dayOptions);

            const offsetStr = getTimezoneOffset(timezone);

            // Day/Night detection (6 AM to 6 PM)
            const hourOptions = {
                timeZone: timezone,
                hour: 'numeric',
                hour12: false,
            };
            const localHour = parseInt(now.toLocaleTimeString('en-US', hourOptions), 10);
            setIsDay(localHour >= 6 && localHour < 18);

            // DST check
            const currentYear = now.getFullYear();
            const jan = new Date(currentYear, 0, 1);
            const jul = new Date(currentYear, 6, 1);

            const getOffsetMin = (date) => {
                try {
                    const localFormatter = new Intl.DateTimeFormat('en-US', {
                        timeZone: timezone,
                        timeZoneName: 'longOffset',
                    });
                    const offsetStr = localFormatter.formatToParts(date).find(
                        (part) => part.type === 'timeZoneName'
                    )?.value || 'GMT+00:00';
                    if (!offsetStr || offsetStr === 'GMT' || offsetStr === 'UTC') return 0;
                    const match = offsetStr.match(/(?:GMT|UTC)([+-])(\d{1,2}):?(\d{2})?/);
                    if (!match) return 0;
                    const sign = match[1] === '+' ? 1 : -1;
                    const hours = parseInt(match[2], 10);
                    const minutes = match[3] ? parseInt(match[3], 10) : 0;
                    return sign * (hours * 60 + minutes);
                } catch {
                    return 0;
                }
            };

            const janOffset = getOffsetMin(jan);
            const julOffset = getOffsetMin(jul);
            const currentOffset = getOffsetMin(now);
            const stdOffset = Math.min(janOffset, julOffset);
            const dstOffset = Math.max(janOffset, julOffset);
            setIsDST(stdOffset !== dstOffset && currentOffset === dstOffset);

            setTime(timeStr);
            setDate(dateStr);
            setDay(dayStr);
            setUtcOffset(offsetStr);
            setIsLoading(false);
        } catch (error) {
            console.error('Error updating clock:', error);
            setIsLoading(false);
        }
    }, [timezone, is24Hour]);

    useEffect(() => {
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, [updateClock]);

    return { time, date, day, utcOffset, isDay, isDST, isLoading, is24Hour };
};