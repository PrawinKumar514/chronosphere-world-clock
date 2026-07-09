import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],

    darkMode: 'class',

    theme: {
        extend: {
            /* ===========================
               Fonts
            =========================== */
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },

            /* ===========================
               Responsive Breakpoints
            =========================== */
            screens: {
                xs: '480px',
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1536px',
            },

            /* ===========================
               Colors
            =========================== */
            colors: {
                neon: {
                    green: '#00ff88',
                    'green-dim': '#00cc66',
                    'green-glow': 'rgba(0,255,136,0.15)',
                    blue: '#00d4ff',
                    pink: '#ff006e',
                    purple: '#7b2ffc',
                },

                dark: {
                    bg: '#000000',
                    card: 'rgba(255,255,255,0.03)',
                    border: 'rgba(255,255,255,0.06)',
                    text: '#ffffff',
                    'text-dim': 'rgba(255,255,255,0.5)',
                },

                light: {
                    bg: '#f5f5f7',
                    card: 'rgba(255,255,255,0.80)',
                    border: 'rgba(0,0,0,0.08)',
                    text: '#1d1d1f',
                    'text-dim': 'rgba(0,0,0,0.5)',
                },
            },

            /* ===========================
               Font Sizes
            =========================== */
            fontSize: {
                hero: ['5rem', { lineHeight: '1' }],
                display: ['4rem', { lineHeight: '1' }],
                clock: ['6rem', { lineHeight: '1' }],
            },

            /* ===========================
               Border Radius
            =========================== */
            borderRadius: {
                sm: '8px',
                md: '14px',
                lg: '20px',
                xl: '28px',
                '2xl': '36px',
            },

            /* ===========================
               Backdrop Blur
            =========================== */
            backdropBlur: {
                xs: '2px',
                sm: '4px',
                md: '12px',
                lg: '20px',
                xl: '32px',
            },

            /* ===========================
               Box Shadows
            =========================== */
            boxShadow: {
                neon:
                    '0 0 30px rgba(0,255,136,0.15), 0 0 60px rgba(0,255,136,0.05)',

                'neon-lg':
                    '0 0 60px rgba(0,255,136,0.2), 0 0 120px rgba(0,255,136,0.08)',

                glass:
                    '0 8px 32px rgba(0,0,0,0.40)',

                'glass-light':
                    '0 8px 32px rgba(0,0,0,0.08)',

                card:
                    '0 4px 24px rgba(0,0,0,0.30)',
            },

            /* ===========================
               Backgrounds
            =========================== */
            backgroundImage: {
                grid:
                    'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',

                glow:
                    'radial-gradient(circle at center, rgba(0,255,136,0.18), transparent 70%)',

                cyber:
                    'linear-gradient(135deg,#000000,#06160d,#000000)',
            },

            /* ===========================
               Animations
            =========================== */
            animation: {
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',

                float: 'float 6s ease-in-out infinite',

                'float-delayed':
                    'float 6s ease-in-out 2s infinite',

                'slide-up':
                    'slide-up 0.5s ease-out forwards',

                'fade-in':
                    'fade-in 0.5s ease-out forwards',

                'scale-in':
                    'scale-in 0.3s ease-out forwards',

                'spin-slow':
                    'spin 20s linear infinite',

                'grid-move':
                    'grid-move 8s linear infinite',

                shimmer:
                    'shimmer 2s linear infinite',

                blink:
                    'blink 1s infinite',

                'bounce-slow':
                    'bounce 3s infinite',
            },

            /* ===========================
               Keyframes
            =========================== */
            keyframes: {
                'glow-pulse': {
                    '0%,100%': {
                        opacity: 0.6,
                    },
                    '50%': {
                        opacity: 1,
                    },
                },

                float: {
                    '0%,100%': {
                        transform: 'translateY(0)',
                    },
                    '50%': {
                        transform: 'translateY(-12px)',
                    },
                },

                'slide-up': {
                    '0%': {
                        opacity: 0,
                        transform: 'translateY(24px)',
                    },
                    '100%': {
                        opacity: 1,
                        transform: 'translateY(0)',
                    },
                },

                'fade-in': {
                    from: {
                        opacity: 0,
                    },
                    to: {
                        opacity: 1,
                    },
                },

                'scale-in': {
                    '0%': {
                        opacity: 0,
                        transform: 'scale(0.92)',
                    },
                    '100%': {
                        opacity: 1,
                        transform: 'scale(1)',
                    },
                },

                'grid-move': {
                    '0%': {
                        transform: 'translate(0,0)',
                    },
                    '100%': {
                        transform: 'translate(32px,32px)',
                    },
                },

                shimmer: {
                    '0%': {
                        backgroundPosition: '-1000px 0',
                    },
                    '100%': {
                        backgroundPosition: '1000px 0',
                    },
                },

                blink: {
                    '0%,100%': {
                        opacity: 1,
                    },
                    '50%': {
                        opacity: 0.4,
                    },
                },
            },

            /* ===========================
               Transitions
            =========================== */
            transitionTimingFunction: {
                smooth: 'cubic-bezier(0.22,1,0.36,1)',
            },
            gridTemplateColumns: {
                '24': 'repeat(24, minmax(0, 1fr))',
            },
        },
    },

    plugins: [
        plugin(function ({ addVariant }) {
            addVariant('light', '.light &');
        }),
    ],
};