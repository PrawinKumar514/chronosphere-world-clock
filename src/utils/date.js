/**
 * ==========================================
 * Chronosphere - Date & Time Formatting Utils
 * ==========================================
 */

const DEFAULT_LOCALE = "en-US";

/**
 * Format date
 */
export const formatDate = (
    date,
    options = {}
) => {
    return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
        month: "short",
        day: "numeric",
        year: "numeric",
        ...options,
    }).format(date);
};

/**
 * Format time
 */
export const formatTime = (
    date,
    options = {}
) => {
    return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        ...options,
    }).format(date);
};

/**
 * Format weekday
 */
export const formatDay = (
    date,
    options = {}
) => {
    return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
        weekday: "long",
        ...options,
    }).format(date);
};

/**
 * Format full date
 *
 * Monday, July 6, 2026
 */
export const formatFullDate = (
    date
) => {
    return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date);
};

/**
 * Relative time
 */
export const getRelativeTime = (
    date
) => {
    const now = Date.now();

    const diff =
        now - new Date(date).getTime();

    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    const week = 7 * day;

    if (diff < minute) return "Just now";

    if (diff < hour)
        return `${Math.floor(
            diff / minute
        )} min ago`;

    if (diff < day)
        return `${Math.floor(
            diff / hour
        )} hr ago`;

    if (diff < week)
        return `${Math.floor(
            diff / day
        )} day ago`;

    return formatDate(new Date(date));
};

/**
 * UTC Offset
 *
 * Example:
 * UTC+05:30
 */
export const formatTimezoneOffset = (
    offsetMinutes
) => {
    const sign =
        offsetMinutes >= 0 ? "+" : "-";

    const absolute =
        Math.abs(offsetMinutes);

    const hours = Math.floor(
        absolute / 60
    );

    const minutes = absolute % 60;

    return `UTC${sign}${String(hours).padStart(
        2,
        "0"
    )}:${String(minutes).padStart(
        2,
        "0"
    )}`;
};

/**
 * Format duration
 *
 * Example:
 * 1h 23m
 */
export const formatDuration = (
    totalSeconds
) => {
    const hours = Math.floor(
        totalSeconds / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds =
        totalSeconds % 60;

    if (hours > 0)
        return `${hours}h ${minutes}m`;

    if (minutes > 0)
        return `${minutes}m ${seconds}s`;

    return `${seconds}s`;
};