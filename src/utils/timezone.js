// ============================================
// Chronosphere - Timezone Utilities
// ============================================

// Cache timezone list once
const SUPPORTED_TIMEZONES =
    typeof Intl.supportedValuesOf === 'function'
        ? Intl.supportedValuesOf('timeZone')
        : [];

// Popular cities appear first in search
const POPULAR_TIMEZONES = [
    'Asia/Kolkata',
    'Asia/Dubai',
    'Asia/Singapore',
    'Asia/Tokyo',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'America/New_York',
    'America/Chicago',
    'America/Los_Angeles',
    'Australia/Sydney',
];

const formatName = (value = '') =>
    value.replace(/_/g, ' ').trim();

const TIMEZONE_COUNTRY_MAP = {
    // Europe
    'europe/london': { country: 'United Kingdom', code: 'GB' },
    'europe/paris': { country: 'France', code: 'FR' },
    'europe/berlin': { country: 'Germany', code: 'DE' },
    'europe/rome': { country: 'Italy', code: 'IT' },
    'europe/madrid': { country: 'Spain', code: 'ES' },
    'europe/amsterdam': { country: 'Netherlands', code: 'NL' },
    'europe/brussels': { country: 'Belgium', code: 'BE' },
    'europe/athens': { country: 'Greece', code: 'GR' },
    'europe/dublin': { country: 'Ireland', code: 'IE' },
    'europe/vienna': { country: 'Austria', code: 'AT' },
    'europe/warsaw': { country: 'Poland', code: 'PL' },
    'europe/zurich': { country: 'Switzerland', code: 'CH' },
    'europe/prague': { country: 'Czechia', code: 'CZ' },
    'europe/stockholm': { country: 'Sweden', code: 'SE' },
    'europe/oslo': { country: 'Norway', code: 'NO' },
    'europe/helsinki': { country: 'Finland', code: 'FI' },
    'europe/copenhagen': { country: 'Denmark', code: 'DK' },
    'europe/lisbon': { country: 'Portugal', code: 'PT' },
    'europe/moscow': { country: 'Russia', code: 'RU' },
    'europe/istanbul': { country: 'Turkey', code: 'TR' },
    'europe/kiev': { country: 'Ukraine', code: 'UA' },
    'europe/bucharest': { country: 'Romania', code: 'RO' },
    'europe/budapest': { country: 'Hungary', code: 'HU' },

    // Asia
    'asia/kolkata': { country: 'India', code: 'IN' },
    'asia/calcutta': { country: 'India', code: 'IN' },
    'asia/tokyo': { country: 'Japan', code: 'JP' },
    'asia/seoul': { country: 'South Korea', code: 'KR' },
    'asia/shanghai': { country: 'China', code: 'CN' },
    'asia/hong_kong': { country: 'Hong Kong', code: 'HK' },
    'asia/singapore': { country: 'Singapore', code: 'SG' },
    'asia/dubai': { country: 'UAE', code: 'AE' },
    'asia/jakarta': { country: 'Indonesia', code: 'ID' },
    'asia/bangkok': { country: 'Thailand', code: 'TH' },
    'asia/manila': { country: 'Philippines', code: 'PH' },
    'asia/kuala_lumpur': { country: 'Malaysia', code: 'MY' },
    'asia/taipei': { country: 'Taiwan', code: 'TW' },
    'asia/dhaka': { country: 'Bangladesh', code: 'BD' },
    'asia/karachi': { country: 'Pakistan', code: 'PK' },
    'asia/riyadh': { country: 'Saudi Arabia', code: 'SA' },
    'asia/tehran': { country: 'Iran', code: 'IR' },
    'asia/baghdad': { country: 'Iraq', code: 'IQ' },
    'asia/jerusalem': { country: 'Israel', code: 'IL' },
    'asia/amman': { country: 'Jordan', code: 'JO' },
    'asia/beirut': { country: 'Lebanon', code: 'LB' },
    'asia/kathmandu': { country: 'Nepal', code: 'NP' },
    'asia/colombo': { country: 'Sri Lanka', code: 'LK' },
    'asia/tashkent': { country: 'Uzbekistan', code: 'UZ' },
    'asia/ho_chi_minh': { country: 'Vietnam', code: 'VN' },

    // America
    'america/new_york': { country: 'USA', code: 'US' },
    'america/los_angeles': { country: 'USA', code: 'US' },
    'america/chicago': { country: 'USA', code: 'US' },
    'america/denver': { country: 'USA', code: 'US' },
    'america/phoenix': { country: 'USA', code: 'US' },
    'america/anchorage': { country: 'USA', code: 'US' },
    'america/honolulu': { country: 'USA', code: 'US' },
    'america/toronto': { country: 'Canada', code: 'CA' },
    'america/vancouver': { country: 'Canada', code: 'CA' },
    'america/montreal': { country: 'Canada', code: 'CA' },
    'america/mexico_city': { country: 'Mexico', code: 'MX' },
    'america/bogota': { country: 'Colombia', code: 'CO' },
    'america/santiago': { country: 'Chile', code: 'CL' },
    'america/lima': { country: 'Peru', code: 'PE' },
    'america/caracas': { country: 'Venezuela', code: 'VE' },
    'america/buenos_aires': { country: 'Argentina', code: 'AR' },
    'america/sao_paulo': { country: 'Brazil', code: 'BR' },
    'america/rio_branco': { country: 'Brazil', code: 'BR' },
    'america/manaus': { country: 'Brazil', code: 'BR' },
    'america/havana': { country: 'Cuba', code: 'CU' },
    'america/panama': { country: 'Panama', code: 'PA' },
    'america/jamaica': { country: 'Jamaica', code: 'JM' },

    // Australia & Pacific
    'australia/sydney': { country: 'Australia', code: 'AU' },
    'australia/melbourne': { country: 'Australia', code: 'AU' },
    'australia/brisbane': { country: 'Australia', code: 'AU' },
    'australia/perth': { country: 'Australia', code: 'AU' },
    'australia/adelaide': { country: 'Australia', code: 'AU' },
    'australia/darwin': { country: 'Australia', code: 'AU' },
    'australia/hobart': { country: 'Australia', code: 'AU' },
    'pacific/auckland': { country: 'New Zealand', code: 'NZ' },
    'pacific/fiji': { country: 'Fiji', code: 'FJ' },
    'pacific/guam': { country: 'Guam', code: 'GU' },

    // Africa
    'africa/cairo': { country: 'Egypt', code: 'EG' },
    'africa/johannesburg': { country: 'South Africa', code: 'ZA' },
    'africa/nairobi': { country: 'Kenya', code: 'KE' },
    'africa/lagos': { country: 'Nigeria', code: 'NG' },
    'africa/casablanca': { country: 'Morocco', code: 'MA' },
    'africa/tunis': { country: 'Tunisia', code: 'TN' },
    'africa/algiers': { country: 'Algeria', code: 'DZ' },
    'africa/accra': { country: 'Ghana', code: 'GH' },
    'africa/addis_ababa': { country: 'Ethiopia', code: 'ET' },

    // Other
    'indian/maldives': { country: 'Maldives', code: 'MV' },
    'indian/mauritius': { country: 'Mauritius', code: 'MU' },
    'atlantic/reykjavik': { country: 'Iceland', code: 'IS' },
    'atlantic/bermuda': { country: 'Bermuda', code: 'BM' },
};

const getCountryForTimezone = (timezone) => {
    const tzLower = timezone.toLowerCase();
    if (TIMEZONE_COUNTRY_MAP[tzLower]) {
        return TIMEZONE_COUNTRY_MAP[tzLower];
    }
    const parts = timezone.split('/');
    const continent = parts[0];
    const city = formatName(parts[parts.length - 1]);
    
    if (continent === 'Europe') return { country: 'Europe', code: 'EU' };
    if (continent === 'Asia') return { country: 'Asia', code: 'AS' };
    if (continent === 'America') return { country: 'America', code: 'US' };
    if (continent === 'Africa') return { country: 'Africa', code: 'ZA' };
    if (continent === 'Australia') return { country: 'Australia', code: 'AU' };
    if (continent === 'Pacific') return { country: 'Pacific', code: 'NZ' };
    if (continent === 'Atlantic') return { country: 'Atlantic', code: 'IS' };
    if (continent === 'Indian') return { country: 'Indian Ocean', code: 'MV' };

    return { country: city, code: 'UN' };
};

export const getFlagEmoji = (countryCode) => {
    if (!countryCode || countryCode === 'UN' || countryCode === 'EU' || countryCode === 'AS') {
        return '🌐';
    }
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));
    try {
        return String.fromCodePoint(...codePoints);
    } catch {
        return '🌐';
    }
};

const getOffsetMinutesForDate = (date, timezone) => {
    try {
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            timeZoneName: 'longOffset',
        });
        const parts = formatter.formatToParts(date);
        const offsetStr = parts.find((p) => p.type === 'timeZoneName')?.value || '';
        return parseOffsetToMinutes(offsetStr);
    } catch {
        return 0;
    }
};

/**
 * Returns formatted UTC offset
 * Example:
 * UTC+05:30
 */
export const getTimezoneOffset = (timezone) => {
    try {
        const now = new Date();

        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            timeZoneName: 'longOffset',
        });

        const parts = formatter.formatToParts(now);

        const offset = parts.find(
            (part) => part.type === 'timeZoneName'
        )?.value;

        return offset?.replace('GMT', 'UTC') || 'UTC+00:00';
    } catch {
        return 'UTC+00:00';
    }
};

/**
 * Returns short timezone abbreviation
 * Example:
 * IST
 * EDT
 * JST
 */
export const getTimezoneAbbreviation = (timezone) => {
    try {
        const now = new Date();

        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            timeZoneName: 'short',
        });

        const parts = formatter.formatToParts(now);

        return (
            parts.find(
                (part) => part.type === 'timeZoneName'
            )?.value || ''
        );
    } catch {
        return '';
    }
};

/**
 * Format timezone name
 *
 * America/New_York
 * ->
 * New York
 */
export const getCityFromTimezone = (timezone) => {
    if (!timezone) return '';

    const parts = timezone.split('/');

    return formatName(parts[parts.length - 1]);
};

/**
 * Returns continent
 */
export const getContinentFromTimezone = (timezone) => {
    if (!timezone) return '';

    return timezone.split('/')[0];
};

const TIMEZONE_CACHE = new Map();

/**
 * Returns full timezone object
 */
const CITY_DATABASE = [
    // India
    { city: 'Chennai', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Mumbai', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Delhi', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Bangalore', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Hyderabad', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Ahmedabad', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Pune', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { city: 'Kolkata', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },

    // USA
    { city: 'New York', country: 'USA', code: 'US', timezone: 'America/New_York' },
    { city: 'Los Angeles', country: 'USA', code: 'US', timezone: 'America/Los_Angeles' },
    { city: 'Chicago', country: 'USA', code: 'US', timezone: 'America/Chicago' },
    { city: 'Houston', country: 'USA', code: 'US', timezone: 'America/Chicago' },
    { city: 'Phoenix', country: 'USA', code: 'US', timezone: 'America/Phoenix' },
    { city: 'Philadelphia', country: 'USA', code: 'US', timezone: 'America/New_York' },
    { city: 'San Antonio', country: 'USA', code: 'US', timezone: 'America/Chicago' },
    { city: 'San Diego', country: 'USA', code: 'US', timezone: 'America/Los_Angeles' },
    { city: 'Dallas', country: 'USA', code: 'US', timezone: 'America/Chicago' },
    { city: 'San Jose', country: 'USA', code: 'US', timezone: 'America/Los_Angeles' },
    { city: 'Austin', country: 'USA', code: 'US', timezone: 'America/Chicago' },
    { city: 'Jacksonville', country: 'USA', code: 'US', timezone: 'America/New_York' },
    { city: 'San Francisco', country: 'USA', code: 'US', timezone: 'America/Los_Angeles' },
    { city: 'Seattle', country: 'USA', code: 'US', timezone: 'America/Los_Angeles' },
    { city: 'Denver', country: 'USA', code: 'US', timezone: 'America/Denver' },
    { city: 'Boston', country: 'USA', code: 'US', timezone: 'America/New_York' },

    // Japan
    { city: 'Tokyo', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Yokohama', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Osaka', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Nagoya', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Sapporo', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Fukuoka', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Kobe', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { city: 'Kyoto', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },

    // Australia
    { city: 'Sydney', country: 'Australia', code: 'AU', timezone: 'Australia/Sydney' },
    { city: 'Melbourne', country: 'Australia', code: 'AU', timezone: 'Australia/Melbourne' },
    { city: 'Brisbane', country: 'Australia', code: 'AU', timezone: 'Australia/Brisbane' },
    { city: 'Perth', country: 'Australia', code: 'AU', timezone: 'Australia/Perth' },
    { city: 'Adelaide', country: 'Australia', code: 'AU', timezone: 'Australia/Adelaide' },
    { city: 'Gold Coast', country: 'Australia', code: 'AU', timezone: 'Australia/Sydney' },
    { city: 'Newcastle', country: 'Australia', code: 'AU', timezone: 'Australia/Sydney' },
    { city: 'Canberra', country: 'Australia', code: 'AU', timezone: 'Australia/Sydney' },

    // United Kingdom
    { city: 'London', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Birmingham', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Glasgow', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Liverpool', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Leeds', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Sheffield', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Edinburgh', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Bristol', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { city: 'Manchester', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },

    // Canada
    { city: 'Toronto', country: 'Canada', code: 'CA', timezone: 'America/Toronto' },
    { city: 'Montreal', country: 'Canada', code: 'CA', timezone: 'America/Toronto' },
    { city: 'Vancouver', country: 'Canada', code: 'CA', timezone: 'America/Vancouver' },
    { city: 'Calgary', country: 'Canada', code: 'CA', timezone: 'America/Edmonton' },
    { city: 'Ottawa', country: 'Canada', code: 'CA', timezone: 'America/Toronto' },
    { city: 'Edmonton', country: 'Canada', code: 'CA', timezone: 'America/Edmonton' },
];

const calculateDynamicFields = (now, jan, jul, timezone) => {
    let currentLocalTime = '';
    let isDay = true;
    let isDST = false;

    try {
        const timeFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });
        currentLocalTime = timeFormatter.format(now);

        const hourFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: 'numeric',
            hour12: false,
        });
        const localHour = parseInt(hourFormatter.format(now), 10);
        isDay = localHour >= 6 && localHour < 18;

        const janOffset = getOffsetMinutesForDate(jan, timezone);
        const julOffset = getOffsetMinutesForDate(jul, timezone);
        const currentOffset = getOffsetMinutesForDate(now, timezone);
        const stdOffset = Math.min(janOffset, julOffset);
        const dstOffset = Math.max(janOffset, julOffset);
        isDST = stdOffset !== dstOffset && currentOffset === dstOffset;
    } catch (e) {
        // fallback
    }

    return {
        currentLocalTime,
        isDay,
        isDST,
    };
};

/**
 * Returns full timezone object
 */
export const getAllTimezones = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const jan = new Date(currentYear, 0, 1);
    const jul = new Date(currentYear, 6, 1);

    const dbZones = CITY_DATABASE.map((item) => {
        const key = `${item.city}-${item.timezone}`.toLowerCase();
        let cached = TIMEZONE_CACHE.get(key);
        if (!cached) {
            const flagEmoji = getFlagEmoji(item.code);
            const utcOffset = getTimezoneOffset(item.timezone);
            const continent = getContinentFromTimezone(item.timezone);

            cached = {
                id: key.replace(/\//g, '-'),
                city: item.city,
                country: item.country,
                continent,
                timezone: item.timezone,
                utcOffset,
                flagEmoji,
            };
            TIMEZONE_CACHE.set(key, cached);
        }

        const dynamic = calculateDynamicFields(now, jan, jul, item.timezone);
        return { ...cached, ...dynamic };
    });

    const ianaZones = SUPPORTED_TIMEZONES.filter((tz) => {
        const city = getCityFromTimezone(tz);
        return !CITY_DATABASE.some((item) => item.city.toLowerCase() === city.toLowerCase());
    }).map((timezone) => {
        let cached = TIMEZONE_CACHE.get(timezone);
        if (!cached) {
            const parts = timezone.split('/');
            const continent = parts[0];
            const city = formatName(parts[parts.length - 1]);
            const { country, code } = getCountryForTimezone(timezone);
            const flagEmoji = getFlagEmoji(code);
            const utcOffset = getTimezoneOffset(timezone);

            cached = {
                id: timezone.toLowerCase().replace(/\//g, '-'),
                city,
                country,
                continent,
                timezone,
                utcOffset,
                flagEmoji,
            };
            TIMEZONE_CACHE.set(timezone, cached);
        }

        const dynamic = calculateDynamicFields(now, jan, jul, timezone);
        return { ...cached, ...dynamic };
    });

    const zones = [...dbZones, ...ianaZones];

    return zones.sort((a, b) => {
        const aPopular = POPULAR_TIMEZONES.includes(a.timezone);
        const bPopular = POPULAR_TIMEZONES.includes(b.timezone);

        if (aPopular !== bPopular) {
            return aPopular ? -1 : 1;
        }

        return a.city.localeCompare(b.city);
    });
};

/**
 * Search timezone list
 */
export const searchTimezones = (
    query,
    limit = 20
) => {
    const q = query.trim().toLowerCase();

    if (!q) return [];

    const all = getAllTimezones();

    return all
        .filter((item) => {
            const city = item.city.toLowerCase();
            const country = item.country.toLowerCase();
            const timezone = item.timezone.toLowerCase();
            const utcOffset = item.utcOffset.toLowerCase();
            const continent = item.continent.toLowerCase();

            return (
                city.includes(q) ||
                country.includes(q) ||
                timezone.includes(q) ||
                utcOffset.includes(q) ||
                continent.includes(q)
            );
        })
        .slice(0, limit);
};

/**
 * Filter by continent
 */
export const getTimezonesByContinent = (
    continent
) => {
    return getAllTimezones().filter((item) =>
        item.continent
            .toLowerCase()
            .startsWith(continent.toLowerCase())
    );
};

/**
 * Popular timezones
 */
export const getPopularTimezones = () => {
    return getAllTimezones().filter((item) =>
        POPULAR_TIMEZONES.includes(item.timezone)
    );
};

const parseOffsetToMinutes = (offsetStr) => {
    if (!offsetStr || offsetStr === 'GMT' || offsetStr === 'UTC') return 0;
    const match = offsetStr.match(/(?:GMT|UTC)([+-])(\d{1,2}):?(\d{2})?/);
    if (!match) return 0;
    const sign = match[1] === '+' ? 1 : -1;
    const hours = parseInt(match[2], 10);
    const minutes = match[3] ? parseInt(match[3], 10) : 0;
    return sign * (hours * 60 + minutes);
};

export const getTimeDifference = (timezone) => {
    try {
        const targetOffsetStr = getTimezoneOffset(timezone);
        const now = new Date();
        const localFormatter = new Intl.DateTimeFormat('en-US', {
            timeZoneName: 'longOffset',
        });
        const localOffsetStr = localFormatter.formatToParts(now).find(
            (part) => part.type === 'timeZoneName'
        )?.value || 'GMT+00:00';

        const targetMinutes = parseOffsetToMinutes(targetOffsetStr);
        const localMinutes = parseOffsetToMinutes(localOffsetStr);

        const diffMinutes = targetMinutes - localMinutes;
        const diffHours = diffMinutes / 60;

        let label = '';
        if (diffMinutes === 0) {
            label = 'Same Time';
        } else {
            const formattedHours = Number(Math.abs(diffHours).toFixed(2).replace(/\.0+$/, ''));
            label = diffHours > 0 ? `+${formattedHours}h` : `-${formattedHours}h`;
        }

        return {
            hours: diffHours,
            label,
            ahead: diffHours > 0,
            behind: diffHours < 0,
        };
    } catch {
        return {
            hours: 0,
            label: 'Same Time',
            ahead: false,
            behind: false,
        };
    }
};