/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1D3853',
        'on-primary': '#FFFFFF',
        'primary-container': '#0F2135',
        'on-primary-container': '#DCE6F7',
        secondary: '#2C5278',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#DCE6F7',
        'on-secondary-container': '#0F2135',
        tertiary: '#182746',
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#2C5278',
        'on-tertiary-container': '#DCE6F7',
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
        'error-container': '#FFDAD6',
        'on-error-container': '#93000A',
        success: '#15803D',
        'on-success': '#FFFFFF',
        'success-container': '#DCFCE7',
        'on-success-container': '#14532D',
        background: '#EEF3FB',
        'on-background': '#0F2135',
        surface: '#EEF3FB',
        'surface-dim': '#DCE6F7',
        'surface-bright': '#EEF3FB',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#F5F8FD',
        'surface-container': '#DCE6F7',
        'surface-container-high': '#D0DEF5',
        'surface-container-highest': '#C3D5F2',
        'on-surface': '#0F2135',
        'surface-variant': '#DCE6F7',
        'on-surface-variant': '#2C5278',
        outline: '#4B6987',
        'outline-variant': '#CBD7E8',
        'inverse-surface': '#1D3853',
        'inverse-on-surface': '#EEF3FB',
        'inverse-primary': '#DCE6F7',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '48px',
        'page-margin': '32px',
      },
      fontFamily: {
        display: ['"Quicksand"', 'sans-serif'],
        headline: ['"Quicksand"', 'sans-serif'],
        title: ['"Quicksand"', 'sans-serif'],
        body: ['"Quicksand"', 'sans-serif'],
        label: ['"Quicksand"', 'sans-serif'],
        code: ['"Geist Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': [
          '48px',
          { lineHeight: '56px', letterSpacing: '-0.75px', fontWeight: '700' },
        ],
        'display-lg-mobile': [
          '32px',
          { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '700' },
        ],
        'headline-lg': [
          '34px',
          { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '600' },
        ],
        'headline-lg-mobile': [
          '26px',
          { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '600' },
        ],
        'headline-md': [
          '24px',
          { lineHeight: '30px', letterSpacing: '-0.25px', fontWeight: '600' },
        ],
        'headline-sm': [
          '18px',
          { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' },
        ],
        'title-md': [
          '16px',
          { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' },
        ],
        'body-lg': [
          '16px',
          { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-md': [
          '14px',
          { lineHeight: '21px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-sm': [
          '12px',
          { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'label-lg': [
          '14px',
          { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' },
        ],
        'label-md': [
          '12px',
          { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '500' },
        ],
        'label-sm': [
          '11px',
          { lineHeight: '14px', letterSpacing: '0.3px', fontWeight: '500' },
        ],
        'code-md': [
          '13px',
          { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' },
        ],
      },
      transitionDuration: {
        'state-change': '100ms',
        'panel-toggle': '200ms',
        'menu-open': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'panel-toggle': '0ms',
        'menu-open': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'panel-toggle': 'cubic-bezier(0.2, 0, 0, 1)',
        'menu-open': 'ease-out',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
