/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                sand: '#E8DFD0', // Darker/Warmer cream
                jungle: '#1A3C2A', // Slightly richer green
                terracotta: '#C75B39', // terracotta
                slate: '#5A5A5A', // volcanic rock
            },
            fontFamily: {
                playfair: ['"Playfair Display"', 'serif'],
                inter: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
    darkMode: 'class',
};
