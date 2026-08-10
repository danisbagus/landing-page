/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,pure,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                heading: ['var(--font-heading)', 'Inter', 'sans-serif'],
                body: ['var(--font-body)', 'Inter', 'sans-serif'],
                mono: ['var(--font-mono)', '"IBM Plex Mono"', 'monospace'],
            },
            maxWidth: {
                container: 'var(--container-max)',
            },
        },
    },
    plugins: [],
}
