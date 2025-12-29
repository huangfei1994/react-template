/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/pages/**/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/App.tsx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
      },
      backgroundColor: {
        default: 'var(--color-bg-default)',
        primary: 'var(--color-bg-primary)',
        primaryDisabled: 'var(--color-bg-primary-disabled)',
        container: 'var(--color-bg-container)',
        containerHover: 'var(--color-bg-container-hover)',
        secondary: 'var(--color-bg-secondary)',
        tertiary: 'var(--color-bg-tertiary)',
        pop: 'var(--color-bg-pop)',
      },
      textColor: {
        primary: 'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        disabled: 'var(--color-text-disabled)',
        placeholder: 'var(--color-text-placeholder)',
        pop: 'var(--color-bg-pop)',
        error: 'var(--color-text-error)',
      },
      borderColor: {
        primary: 'var(--color-border-primary)',
      },
    },
  },
}
