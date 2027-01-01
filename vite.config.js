import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pxtorem from 'postcss-pxtorem';

// Styles are written in the exact px values from Figma and compiled to rem.
// Between 1200 and 1439px the root font size shrinks, so the 1440 layout scales as a whole.
export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    postcss: { plugins: [pxtorem({ rootValue: 16, propList: ['*'], minPixelValue: 2, unitPrecision: 5 })] },
  },
});
