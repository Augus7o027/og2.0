import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Primary - Yellow from mockups
                primary: {
                    DEFAULT: '#FACC15',
                    50: '#FEFCE8',
                    100: '#FEF9C3',
                    200: '#FEF08A',
                    300: '#FDE047',
                    400: '#FACC15',
                    500: '#EAB308',
                    600: '#CA8A04',
                    700: '#A16207',
                    800: '#854D0E',
                    900: '#713F12',
                },
                // Background colors
                background: {
                    light: '#F9FAFB',
                    dark: '#09090B', // Zinc 950 (Richer Black)
                },
                // Card colors
                card: {
                    light: '#FFFFFF',
                    dark: '#18181B', // Zinc 900
                },
                // Surface colors
                surface: {
                    light: '#F1F5F9',
                    dark: '#27272A', // Zinc 800 - Standardized neutral input background
                },
                // Status colors
                success: {
                    DEFAULT: '#10B981',
                    50: '#ECFDF5',
                    100: '#D1FAE5',
                    500: '#10B981',
                    600: '#059669',
                },
                danger: {
                    DEFAULT: '#EF4444',
                    50: '#FEF2F2',
                    100: '#FEE2E2',
                    500: '#EF4444',
                    600: '#DC2626',
                },
                warning: {
                    DEFAULT: '#F59E0B',
                    50: '#FFFBEB',
                    100: '#FEF3C7',
                    500: '#F59E0B',
                    600: '#D97706',
                },
            },
            fontFamily: {
                display: ['Inter', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: '12px',
                'xl': '16px',
                '2xl': '20px',
            },
            boxShadow: {
                'glow': '0 0 20px -5px rgba(250, 204, 21, 0.3)',
                'glow-lg': '0 0 40px -10px rgba(250, 204, 21, 0.4)',
            },
        },
    },
    plugins: [],
}

export default config
