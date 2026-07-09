import {
    createContext,
    useContext,
    useState,
    useEffect,
    useMemo,
    useCallback,
} from "react";

const STORAGE_KEY = "chronosphere-theme";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const getInitialTheme = () => {
        if (typeof window === "undefined") {
            return "dark";
        }

        const savedTheme =
            localStorage.getItem(STORAGE_KEY);

        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }

        return window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches
            ? "dark"
            : "light";
    };

    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        const root = document.documentElement;

        root.classList.remove("dark", "light");

        root.classList.add(theme);

        localStorage.setItem(
            STORAGE_KEY,
            theme
        );
    }, [theme]);

    useEffect(() => {
        const media =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            );

        const handleChange = (e) => {
            const saved =
                localStorage.getItem(
                    STORAGE_KEY
                );

            if (!saved) {
                setTheme(
                    e.matches
                        ? "dark"
                        : "light"
                );
            }
        };

        media.addEventListener(
            "change",
            handleChange
        );

        return () =>
            media.removeEventListener(
                "change",
                handleChange
            );
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((prev) =>
            prev === "dark"
                ? "light"
                : "dark"
        );
    }, []);

    const value = useMemo(
        () => ({
            theme,
            setTheme,
            toggleTheme,
            isDark:
                theme === "dark",
            isLight:
                theme === "light",
        }),
        [theme, toggleTheme]
    );

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context =
        useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used inside ThemeProvider."
        );
    }

    return context;
}