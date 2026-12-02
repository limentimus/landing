// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// analytics + search console verification, only when configured
/** @type {HeadTag[]} rendered in src/pages/index.astro */
const head = [];
if (process.env.GSITEVERIFICATION?.trim()) {
  head.push({ tag: 'meta', attrs: { name: 'google-site-verification', content: process.env.GSITEVERIFICATION } });
}
if (process.env.RY_ANALYTICS?.trim()) {
  head.push({
    tag: 'script',
    attrs: { 
      src: process.env.RY_ANALYTICS,
      defer: true,
      ...(process.env.RY_ANALYTICS_SITEID ? { 'data-site-id': process.env.RY_ANALYTICS_SITEID } : {})
    },
  });
}

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    define: { __HEAD_TAGS__: JSON.stringify(head) },
  },
});
