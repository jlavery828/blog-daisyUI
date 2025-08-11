import typography from '@tailwindcss/typography';
import daisyui from 'daisyui';

export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
        typography: {
            DEFAULT: {}
        }
    },
  },

  plugins: [typography, daisyui],

  daisyui: {
    themes: ['light', 'dark', 'cupcake', 'synthwave', 'forest', 'dracula'], // etc.
  },
};