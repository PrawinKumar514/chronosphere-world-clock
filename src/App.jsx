import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './components/Loading';
import { MotionConfig } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';

const Home = lazy(() => import('./pages/Home'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Settings = lazy(() => import('./pages/Settings'));
const WorldMap = lazy(() => import('./pages/WorldMap'));
const MeetingPlanner = lazy(() => import('./pages/MeetingPlanner'));
const About = lazy(() => import('./pages/About'));

function App() {
    const [animationsEnabled] = useLocalStorage(
        'chronosphere-animations',
        typeof window !== 'undefined' ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches : true
    );

    return (
        <React.Fragment>
            <ThemeProvider>
                <MotionConfig transition={{ duration: animationsEnabled ? undefined : 0 }}>
                    <BrowserRouter>

                    <div
                        className="
                            min-h-screen
                            bg-dark-bg
                            text-dark-text
                            font-sans
                            antialiased
                            transition-all
                            duration-300
                            dark:bg-dark-bg
                            dark:text-dark-text
                            light:bg-light-bg
                            light:text-light-text
                        "
                    >

                        <Navbar />

                        <main
                            className="
                                max-w-7xl
                                mx-auto
                                min-h-[calc(100vh-140px)]
                                px-4
                                sm:px-6
                                lg:px-8
                                pt-20
                                pb-10
                            "
                        >
                            <Suspense
                                fallback={<Loading />}
                            >
                                <Routes>

                                    <Route
                                        path="/"
                                        element={<Home />}
                                    />

                                    <Route
                                        path="/favorites"
                                        element={<Favorites />}
                                    />

                                    <Route
                                        path="/settings"
                                        element={<Settings />}
                                    />

                                    <Route
                                        path="/map"
                                        element={<WorldMap />}
                                    />

                                    <Route
                                        path="/planner"
                                        element={<MeetingPlanner />}
                                    />

                                    <Route
                                        path="/about"
                                        element={<About />}
                                    />

                                </Routes>
                            </Suspense>
                        </main>

                        <Footer />

                    </div>

                </BrowserRouter>
                </MotionConfig>
            </ThemeProvider>
        </React.Fragment>
    );
}

export default App;