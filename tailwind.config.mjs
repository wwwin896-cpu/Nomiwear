/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cyan: '#06B6D4',
        green: '#10B981',
        blue: '#3B82F6',
        red: '#E53935',
        'text-primary': '#333333',
        'text-secondary': '#999999',
        'text-tertiary': '#cccccc',
        border: '#e5e5e5',
        'bg-card': '#f5f5f7',
        'bg-alt': '#f5f5f7',
      },
    },
  },
  plugins: [],
};
