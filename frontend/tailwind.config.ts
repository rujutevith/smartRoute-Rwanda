import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          400: '#2dd4bf', // Teal accent
          500: '#14b8a6', 
          900: '#134e4a',
        },
        safari: {
          400: '#facc15', // vibrant gold/yellow
          500: '#eab308', 
          600: '#ca8a04', 
        },
        savanna: {
          400: '#fb923c', // Warm orange/red earth
          500: '#f97316',
          900: '#7c2d12',
        },
        rwandan: {
          400: '#4ade80', // lush hills green
          500: '#22c55e',
          900: '#14532d',
        }
      },
    },
  },
  plugins: [],
};
export default config;
