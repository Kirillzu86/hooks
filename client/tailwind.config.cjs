/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            gap: {
                '3': '0.75rem'
            }
        },
    },
    plugins: [],
    corePlugins: {
        preflight: false
    },
    important: true
}