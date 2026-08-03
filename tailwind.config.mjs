/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cyan: '#06B6D4',
        green: '#10B981',
        blue: '#3B82F6',
        red: '#E53935',
        'text-primary': '#2d3748',
        'text-secondary': '#718096',
        'text-tertiary': '#a0aec0',
        border: '#e2e8f0',
        'bg-card': '#f5f6f8',
        'bg-alt': '#f7f8fa',
        // dark mode
        dark: {
          bg: '#1a202c',
          card: '#1f2937',
          elevated: '#252f40',
          text: '#e2e8f0',
          text2: '#a0aec0',
          border: '#2d3748',
        },
      },
    },
  },
  plugins: [],
};
