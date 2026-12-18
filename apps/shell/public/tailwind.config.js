/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0037B0',
        'on-primary': '#FFFFFF',
        'primary-container': '#1D4ED8',
        'on-primary-container': '#CAD3FF',
        secondary: '#904D00',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#FE932C',
        'on-secondary-container': '#663500',
        tertiary: '#7F2500',
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#A73400',
        'on-tertiary-container': '#FFC9B7',
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
        'error-container': '#FFDAD6',
        'on-error-container': '#93000A',
        success: '#15803D',
        'on-success': '#FFFFFF',
        'success-container': '#DCFCE7',
        'on-success-container': '#14532D',
        background: '#F8F9FF',
        'on-background': '#0B1C30',
        surface: '#F8F9FF',
        'surface-dim': '#CBDBF5',
        'surface-bright': '#F8F9FF',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#EFF4FF',
        'surface-container': '#E5EEFF',
        'surface-container-high': '#DCE9FF',
        'surface-container-highest': '#D3E4FE',
        'on-surface': '#0B1C30',
        'surface-variant': '#E0E1F4',
        'on-surface-variant': '#434655',
        outline: '#747686',
        'outline-variant': '#C4C5D7',
        'inverse-surface': '#213145',
        'inverse-on-surface': '#EAF1FF',
        'inverse-primary': '#B7C4FF',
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
        display: ['"Space Grotesk"', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        title: ['"Geist"', 'sans-serif'],
        body: ['"Geist"', 'sans-serif'],
        label: ['"Geist"', 'sans-serif'],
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
