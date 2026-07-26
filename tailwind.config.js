/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // High-Density Operational Color Technology Architecture
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1', // Rich Indigo Accent
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        energy: {
          50: '#ecfdf5',
          100: '#d1fae5',
          400: '#34d399',
          500: '#10b981', // Emerald Efficiency
          600: '#059669',
          950: '#022c22',
        },
        thermal: {
          50: '#fff7ed',
          400: '#fbbf24',
          500: '#f59e0b', // Warm Amber
          600: '#d97706',
          950: '#451a03',
        },
        compute: {
          400: '#22d3ee',
          500: '#06b6d4', // Cyan IT Compute
          600: '#0891b2',
          950: '#083344',
        },
        ai: {
          400: '#c084fc',
          500: '#a855f7', // Violet AI Intelligence
          600: '#9333ea',
          950: '#3b0764',
        },
        anomaly: {
          400: '#fb7185',
          500: '#f43f5e', // Crimson Anomaly
          600: '#e11d48',
          950: '#4c0519',
        },
        slate: {
          800: '#1e293b',
          850: '#151e32',
          900: '#0f172a',
          950: '#090e1a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'operational-grid': 'linear-gradient(to right, rgba(99, 102, 241, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.04) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}
