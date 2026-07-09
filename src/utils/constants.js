/**
 * ==========================================
 * Chronosphere - Global Constants
 * ==========================================
 */

/* -----------------------------
   App Information
------------------------------ */

export const APP_NAME = "Chronosphere";

export const APP_VERSION = "1.0.0";

export const APP_DESCRIPTION =
    "Premium World Time Dashboard";

/* -----------------------------
   Generate Unique ID
------------------------------ */

export const generateId = () => {
    if (
        typeof crypto !== "undefined" &&
        crypto.randomUUID
    ) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 10)}`;
};

/* -----------------------------
   Default Clock Data
------------------------------ */

const DEFAULT_CITIES = [
    {
        city: "New York",
        country: "USA",
        timezone: "America/New_York",
    },
    {
        city: "London",
        country: "United Kingdom",
        timezone: "Europe/London",
    },
    {
        city: "Paris",
        country: "France",
        timezone: "Europe/Paris",
    },
    {
        city: "Dubai",
        country: "UAE",
        timezone: "Asia/Dubai",
    },
    {
        city: "Tokyo",
        country: "Japan",
        timezone: "Asia/Tokyo",
    },
    {
        city: "Sydney",
        country: "Australia",
        timezone: "Australia/Sydney",
    },
];

export const DEFAULT_CLOCKS =
    DEFAULT_CITIES.map((clock, index) => ({
        id: generateId(),
        ...clock,
        utcOffset: "",
        is24Hour: false,
        addedAt: Date.now() + index,
    }));

/* -----------------------------
   Popular Timezones
------------------------------ */

export const PRESET_TIMEZONES = [
    {
        city: "New York",
        country: "USA",
        timezone: "America/New_York",
    },
    {
        city: "Los Angeles",
        country: "USA",
        timezone: "America/Los_Angeles",
    },
    {
        city: "Chicago",
        country: "USA",
        timezone: "America/Chicago",
    },
    {
        city: "Toronto",
        country: "Canada",
        timezone: "America/Toronto",
    },
    {
        city: "London",
        country: "United Kingdom",
        timezone: "Europe/London",
    },
    {
        city: "Paris",
        country: "France",
        timezone: "Europe/Paris",
    },
    {
        city: "Berlin",
        country: "Germany",
        timezone: "Europe/Berlin",
    },
    {
        city: "Dubai",
        country: "UAE",
        timezone: "Asia/Dubai",
    },
    {
        city: "Singapore",
        country: "Singapore",
        timezone: "Asia/Singapore",
    },
    {
        city: "Tokyo",
        country: "Japan",
        timezone: "Asia/Tokyo",
    },
    {
        city: "Seoul",
        country: "South Korea",
        timezone: "Asia/Seoul",
    },
    {
        city: "Sydney",
        country: "Australia",
        timezone: "Australia/Sydney",
    },
    {
        city: "Delhi",
        country: "India",
        timezone: "Asia/Kolkata",
    },
    {
        city: "Mumbai",
        country: "India",
        timezone: "Asia/Kolkata",
    },
    {
        city: "Chennai",
        country: "India",
        timezone: "Asia/Kolkata",
    },
    {
        city: "Bangalore",
        country: "India",
        timezone: "Asia/Kolkata",
    },
    {
        city: "Hyderabad",
        country: "India",
        timezone: "Asia/Kolkata",
    },
];

/* -----------------------------
   View Modes
------------------------------ */

export const VIEW_MODES = [
    "digital",
    "analog",
    "both",
];

/* -----------------------------
   Sorting
------------------------------ */

export const SORT_OPTIONS = [
    "default",
    "alphabetical",
    "timezone",
];

/* -----------------------------
   Themes
------------------------------ */

export const THEMES = {
    DARK: "dark",
    LIGHT: "light",
};

/* -----------------------------
   Keyboard Shortcuts
------------------------------ */

export const KEYBOARD_SHORTCUTS = {
    SEARCH: "Ctrl+K",
    CLOSE: "Escape",
    FULLSCREEN: "F11",
    COPY: "Ctrl+C",
};

/* -----------------------------
   Local Storage Keys
------------------------------ */

export const STORAGE_KEYS = {
    CLOCKS: "chronosphere-clocks",
    FAVORITES: "chronosphere-favorites",
    PINNED: "chronosphere-pinned",
    VIEW_MODE: "chronosphere-view-mode",
    SORT: "chronosphere-sort",
    THEME: "chronosphere-theme",
    HOUR_FORMAT: "chronosphere-24hour",
    SHOW_SECONDS:
        "chronosphere-seconds",
};

/* -----------------------------
   Weather
------------------------------ */

export const WEATHER_REFRESH_TIME =
    30 * 60 * 1000;

/* -----------------------------
   Animations
------------------------------ */

export const ANIMATION_DURATION = {
    FAST: 0.2,
    NORMAL: 0.3,
    SLOW: 0.5,
};