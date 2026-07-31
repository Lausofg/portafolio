import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#FFFFFF',
        surface: '#FFF8FB',
        accent: '#F5B7D2',
        accentSoft: '#FFDCEB',
        pinkLight: '#FCEEF5',
        text: '#2C2C2C',
        muted: '#6B7280',
        borderSoft: '#F2DCE8',
      },
      boxShadow: {
        soft: '0 24px 60px rgba(44, 44, 44, 0.08)',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
