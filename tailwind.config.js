/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 90%, 45%)',
        accent: 'hsl(30, 95%, 55%)',
        bg: 'hsl(210, 20%, 98%)',
        surface: 'hsl(210, 20%, 100%)',
        'text-primary': 'hsl(210, 10%, 15%)',
        'text-secondary': 'hsl(210, 10%, 40%)',
        // Dark theme colors
        'dark-bg': 'hsl(220, 13%, 8%)',
        'dark-surface': 'hsl(220, 13%, 12%)',
        'dark-surface-elevated': 'hsl(220, 13%, 16%)',
        'dark-border': 'hsl(220, 13%, 20%)',
        'dark-text-primary': 'hsl(220, 13%, 95%)',
        'dark-text-secondary': 'hsl(220, 13%, 70%)',
        'cyan': 'hsl(180, 100%, 50%)',
        'cyan-dark': 'hsl(180, 100%, 25%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px theme(colors.cyan), 0 0 10px theme(colors.cyan), 0 0 15px theme(colors.cyan)' },
          '100%': { boxShadow: '0 0 10px theme(colors.cyan), 0 0 20px theme(colors.cyan), 0 0 30px theme(colors.cyan)' },
        }
      }
    },
  },
  plugins: [],
}