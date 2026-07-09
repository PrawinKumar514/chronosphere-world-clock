import React, { useCallback, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import StatsPanel from '../components/StatsPanel';
import ClockControls from '../components/ClockControls';
import ClockGrid from '../components/ClockGrid';

import { useLocalStorage } from '../hooks/useLocalStorage';

import {
    generateId,
    DEFAULT_CLOCKS,
} from '../utils/constants';

const Home = () => {
    const navigate = useNavigate();
    const [defaultPage] = useLocalStorage('chronosphere-default-page', 'home');

    useEffect(() => {
        const hasRedirected = sessionStorage.getItem('chronosphere-redirected');
        if (defaultPage === 'favorites' && !hasRedirected) {
            sessionStorage.setItem('chronosphere-redirected', 'true');
            navigate('/favorites', { replace: true });
        }
    }, [defaultPage, navigate]);

    const [clocks, setClocks] = useLocalStorage(
        'chronosphere-clocks',
        DEFAULT_CLOCKS
    );

    const [favorites, setFavorites] = useLocalStorage(
        'chronosphere-favorites',
        []
    );

    const [pinned, setPinned] = useLocalStorage(
        'chronosphere-pinned',
        []
    );

    const [viewMode, setViewMode] = useLocalStorage(
        'chronosphere-view-mode',
        'digital'
    );

    const [sortBy, setSortBy] = useLocalStorage(
        'chronosphere-sort',
        'default'
    );

    const [is24Hour, setIs24Hour] = useLocalStorage(
        'chronosphere-24hour',
        false
    );

    const [showSeconds, setShowSeconds] = useLocalStorage(
        'chronosphere-seconds',
        true
    );

    const addClock = useCallback(
        (timezoneData) => {
            setClocks((prev) => {
                if (
                    prev.some(
                        (clock) =>
                            clock.city === timezoneData.city &&
                            clock.timezone === timezoneData.timezone
                    )
                ) {
                    return prev;
                }

                return [
                    ...prev,
                    {
                        id: generateId(),
                        city:
                            timezoneData.city ||
                            timezoneData.timezone
                                .split('/')
                                .pop(),
                        country:
                            timezoneData.country || '',
                        timezone:
                            timezoneData.timezone,
                        utcOffset:
                            timezoneData.utcOffset || '',
                        is24Hour,
                        addedAt: Date.now(),
                    },
                ];
            });
        },
        [is24Hour, setClocks]
    );

    const deleteClock = useCallback(
        (id) => {
            setClocks((prev) =>
                prev.filter(
                    (clock) => clock.id !== id
                )
            );

            setFavorites((prev) =>
                prev.filter((fav) => fav !== id)
            );

            setPinned((prev) =>
                prev.filter((pin) => pin !== id)
            );
        },
        [setClocks, setFavorites, setPinned]
    );

    const toggleFavorite = useCallback(
        (id) => {
            setFavorites((prev) =>
                prev.includes(id)
                    ? prev.filter((fav) => fav !== id)
                    : [...prev, id]
            );
        },
        [setFavorites]
    );

    const togglePin = useCallback(
        (id) => {
            setPinned((prev) =>
                prev.includes(id)
                    ? prev.filter((pin) => pin !== id)
                    : [...prev, id]
            );
        },
        [setPinned]
    );

    const toggleView = useCallback(() => {}, []);

    const toggle24Hour = useCallback(() => {
        setIs24Hour((prevValue) => {
            const newValue = !prevValue;

            setClocks((prevClocks) =>
                prevClocks.map((clock) => ({
                    ...clock,
                    is24Hour: newValue,
                }))
            );

            return newValue;
        });
    }, [setIs24Hour, setClocks]);

    const toggleSeconds = useCallback(() => {
        setShowSeconds((prev) => !prev);
    }, [setShowSeconds]);

    const stats = useMemo(() => {
        return {
            total: clocks.length,
            favorites: favorites.length,
            timezones: new Set(
                clocks.map((c) => c.timezone)
            ).size,
            countries: new Set(
                clocks.map((c) => c.country)
            ).size,
        };
    }, [clocks, favorites]);

    const sortedClocks = useMemo(() => {
        const list = [...clocks];

        switch (sortBy) {
            case 'alphabetical':
                list.sort((a, b) =>
                    a.city.localeCompare(b.city)
                );
                break;

            case 'timezone':
                list.sort((a, b) =>
                    a.timezone.localeCompare(
                        b.timezone
                    )
                );
                break;

            default:
                break;
        }

        return list;
    }, [clocks, sortBy]);

    const handleSearchSelect = useCallback(
        (result) => {
            addClock(result);
        },
        [addClock]
    );

    return (
        <div className="space-y-8">

            <Header
                title="World Time Dashboard"
                subtitle="Track time across the globe in real time with a beautiful and interactive dashboard."
                stats={stats}
            />

            <SearchBar
                onSelect={handleSearchSelect}
                placeholder="Search cities, countries or timezones..."
            />

            <StatsPanel
                clocks={clocks}
                favorites={favorites}
            />

            <ClockControls
                viewMode={viewMode}
                onViewChange={setViewMode}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onAddClock={() =>
                    document
                        .querySelector(
                            'input[type="text"]'
                        )
                        ?.focus()
                }
                is24Hour={is24Hour}
                onToggle24Hour={toggle24Hour}
                showSeconds={showSeconds}
                onToggleSeconds={toggleSeconds}
            />

            <ClockGrid
                clocks={sortedClocks}
                onDelete={deleteClock}
                onToggleFavorite={toggleFavorite}
                onTogglePin={togglePin}
                onToggleView={toggleView}
                favorites={favorites}
                pinned={pinned}
                viewMode={viewMode}
            />

        </div>
    );
};

export default Home;