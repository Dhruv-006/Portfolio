import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens - Clean Professional Corporate
        background: {
          primary: '#FFFFFF',
          secondary: '#F7F8FA',
          tertiary: '#EEF0F4',
        },
        text: {
          primary: '#1A1D23',
          secondary: '#5A6275',
          tertiary: '#8B93A8',
          inverse: '#FFFFFF',
        },
        accent: {
          primary: '#2D5EFF',      // Professional blue
          primaryHover: '#1E47D6',
          primaryLight: '#E8EEFF',
        },
        border: {
          light: '#E4E7EC',
          medium: '#D0D5DD',
          dark: '#98A2B3',
        },
        surface: {
          primary: '#FFFFFF',
          secondary: '#F7F8FA',
          elevated: '#FFFFFF',
        },
        status: {
          success: '#039855',
          successLight: '#ECFDF3',
          warning: '#F79009',
          warningLight: '#FFFAEB',
          error: '#D92D20',
          errorLight: '#FEF3F2',
        },
        category: {
          ai: '#6366F1',
          ml: '#06B6D4',
          genai: '#D946EF',
          software: '#10B981',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-xl': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.25' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.3' }],
        'heading-md': ['1.25rem', { lineHeight: '1.35' }],
        'heading-sm': ['1.125rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        'caption': ['0.75rem', { lineHeight: '1.5' }],
      },
      spacing: {
        'space-1': '0.25rem',
        'space-2': '0.5rem',
        'space-3': '0.75rem',
        'space-4': '1rem',
        'space-5': '1.25rem',
        'space-6': '1.5rem',
        'space-8': '2rem',
        'space-10': '2.5rem',
        'space-12': '3rem',
        'space-16': '4rem',
        'space-20': '5rem',
        'space-24': '6rem',
      },
      borderRadius: {
        'radius-sm': '0.375rem',
        'radius-md': '0.5rem',
        'radius-lg': '0.75rem',
        'radius-xl': '1rem',
        'radius-2xl': '1.5rem',
      },
      boxShadow: {
        'shadow-sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'shadow-md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'shadow-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'shadow-xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        'shadow-elevated': '0 25px 50px -12px rgb(0 0 0 / 0.15)',
      },
      transitionDuration: {
        'duration-fast': '150ms',
        'duration-normal': '250ms',
        'duration-slow': '350ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-in': 'cubic-bezier(0.7, 0, 0.84, 0)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      maxWidth: {
        'content': '72rem',
        'content-narrow': '48rem',
      },
    },
  },
  plugins: [],
};

export default config;