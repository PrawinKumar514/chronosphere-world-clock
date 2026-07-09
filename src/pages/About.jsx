import React from 'react';
import { motion } from 'framer-motion';
import {
    FiClock,
    FiStar,
    FiGlobe,
    FiCpu,
    FiZap,
    FiShield,
    FiCode,
    FiLayout,
    FiMonitor,
    FiTool,
    FiHeart,
} from 'react-icons/fi';

const About = () => {
    const features = [
        {
            icon: FiClock,
            title: 'Real-time Clocks',
            description: 'Live digital and analog clocks that update every second with smooth transitions.',
        },
        {
            icon: FiStar,
            title: 'Favorites System',
            description: 'Save your most-used timezones and access them instantly from the Favorites page.',
        },
        {
            icon: FiGlobe,
            title: 'World Timezones',
            description: 'Support for any timezone in the world using JavaScript Intl APIs.',
        },
        {
            icon: FiCpu,
            title: 'Weather Integration',
            description: 'Current temperature, conditions, humidity, and wind speed via Open-Meteo API.',
        },
        {
            icon: FiZap,
            title: 'Performance Optimized',
            description: 'Lazy loading, memoization, and optimized re-renders for a snappy experience.',
        },
        {
            icon: FiShield,
            title: 'Privacy First',
            description: 'No backend, no tracking, no data collection. Everything stays in your browser.',
        },
        {
            icon: FiCode,
            title: 'Clean Architecture',
            description: 'Reusable components, custom hooks, and a well-organized folder structure.',
        },
        {
            icon: FiLayout,
            title: 'Responsive Design',
            description: 'Beautiful on desktop, laptop, tablet, and mobile devices.',
        },
        {
            icon: FiMonitor,
            title: 'Dark & Light Mode',
            description: 'Seamless theme switching with a beautiful cyberpunk aesthetic.',
        },
        {
            icon: FiTool,
            title: 'Keyboard Shortcuts',
            description: 'Ctrl+K to search, ESC to close, and more for power users.',
        },
        {
            icon: FiHeart,
            title: 'Made with Passion',
            description: 'Crafted with attention to every detail, from animations to accessibility.',
        },
    ];

    const techStack = [
        { name: 'React 18', color: '#61dafb' },
        { name: 'Vite', color: '#646cff' },
        { name: 'Tailwind CSS', color: '#06b6d4' },
        { name: 'Framer Motion', color: '#ec4899' },
        { name: 'React Router', color: '#f44250' },
        { name: 'LocalStorage', color: '#fbbf24' },
    ];

    return (
        <div className="space-y-10 pb-8">
            {/* Hero */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-10"
            >
                <div className="inline-block p-3 rounded-2xl bg-dark-card border border-dark-border mb-4 light:bg-light-card light:border-light-border">
                    <FiClock className="w-12 h-12 text-neon-green" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-dark-text light:text-light-text">
                    Chronosphere
                </h1>
                <p className="text-dark-text-dim/60 light:text-light-text-dim/60 text-lg mt-3 max-w-2xl mx-auto">
                    Premium World Time Dashboard

A beautifully crafted real-time world clock application featuring
live digital & analog clocks, weather integration, intelligent
timezone management, and a futuristic glassmorphism interface.
                </p>
            </motion.div>

            {/* Project overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-dark-card border border-dark-border rounded-2xl p-6 light:bg-light-card light:border-light-border"
            >
                <h2 className="text-xl font-semibold text-dark-text light:text-light-text mb-3">
                    Project Overview
                </h2>
                <p className="text-dark-text-dim/70 light:text-light-text-dim/70 leading-relaxed">
                    Chronosphere is a modern frontend application built to provide a premium world clock experience with real-time synchronization across global timezones.

Designed using React, Vite, Tailwind CSS and modern UI principles, it combines elegant animations, weather information, timezone intelligence, responsive layouts, and high-performance rendering into a single production-ready dashboard.
                </p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl light:bg-light-bg/50">
                        <div className="text-2xl font-bold text-neon-green">100%</div>
                        <div className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50">
                            Client-side
                        </div>
                    </div>
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl light:bg-light-bg/50">
                        <div className="text-2xl font-bold text-neon-green">0</div>
                        <div className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50">
                            ⚡

Real-Time
                        </div>
                    </div>
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl light:bg-light-bg/50">
                        <div className="text-2xl font-bold text-neon-green">∞</div>
                        <div className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50">
                            Timezones
                        </div>
                    </div>
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl light:bg-light-bg/50">
                        <div className="text-2xl font-bold text-neon-green">⚡</div>
                        <div className="text-xs text-dark-text-dim/50 light:text-light-text-dim/50">
                            Blazing fast
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Features grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h2 className="text-2xl font-semibold text-dark-text light:text-light-text mb-4">
                    Key Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 + index * 0.04 }}
                            className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-neon-green/30 transition-all light:bg-light-card light:border-light-border"
                        >
                            <feature.icon className="w-6 h-6 text-neon-green mb-3" />
                            <h3 className="font-semibold text-dark-text light:text-light-text">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-dark-text-dim/60 light:text-light-text-dim/60 mt-1">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Tech stack */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-dark-card border border-dark-border rounded-2xl p-6 light:bg-light-card light:border-light-border"
            >
                <h2 className="text-xl font-semibold text-dark-text light:text-light-text mb-4">
                    Technology Stack
                </h2>
                <div className="flex flex-wrap gap-3">
                    {techStack.map((tech) => (
                        <span
                            key={tech.name}
                            className="px-4 py-2 rounded-xl text-sm font-medium"
                            style={{
                                backgroundColor: `${tech.color}15`,
                                color: tech.color,
                                border: `1px solid ${tech.color}30`,
                            }}
                        >
                            {tech.name}
                        </span>
                    ))}
                </div>
                <div className="mt-4 text-sm text-dark-text-dim/50 light:text-light-text-dim/50">
                    Plus: React Icons, Framer Motion, LocalStorage, and more.
                </div>
            </motion.div>

            {/* Architecture */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-dark-card border border-dark-border rounded-2xl p-6 light:bg-light-card light:border-light-border"
            >
                <h2 className="text-xl font-semibold text-dark-text light:text-light-text mb-3">
                    Project Architecture
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                        <h4 className="font-medium text-neon-green mb-1">Components</h4>
                        <p className="text-dark-text-dim/60 light:text-light-text-dim/60">
                            Smart containers and presentational components with
                            clear separation of concerns.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-neon-green mb-1">State</h4>
                        <p className="text-dark-text-dim/60 light:text-light-text-dim/60">
                            LocalStorage for persistence, React hooks for state
                            management, and Context API for theming.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-neon-green mb-1">Performance</h4>
                        <p className="text-dark-text-dim/60 light:text-light-text-dim/60">
                            React.memo, useCallback, useMemo, lazy loading, and
                            code splitting for optimal performance.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-neon-green mb-1">Styling</h4>
                        <p className="text-dark-text-dim/60 light:text-light-text-dim/60">
                            Tailwind CSS with custom animations, responsive
                            design, and dark/light theme support.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Footer note */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center text-sm text-dark-text-dim/40 light:text-light-text-dim/40"
            >
                Designed & Developed by
                Prawin Kumar C
                React • Vite • Tailwind CSS
                Chronosphere v1.0.0
            </motion.div>
        </div>
    );
};

export default About;