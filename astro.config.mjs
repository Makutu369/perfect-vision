// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Site URL - Important for SEO and sitemap generation
  site: 'https://perfectvisioneyecare.com',

  adapter: cloudflare({
    platformProxy: {
      enabled: true
    },
    imageService: "cloudflare"
  }),

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    react(),
    sitemap({
      // Sitemap configuration for maximum SEO value
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-GH', // English for Ghana
        },
      },
      // Custom sitemap entries with priorities
      serialize(item) {
        // Homepage gets highest priority
        if (item.url === 'https://perfectvisioneyecare.com/') {
          return {
            ...item,
            priority: 1.0,
            changefreq: 'daily',
          };
        }
        // Insurance page - important for conversions
        if (item.url === 'https://perfectvisioneyecare.com/insurance/') {
          return {
            ...item,
            priority: 0.9,
            changefreq: 'weekly',
          };
        }
        // Blog index page
        if (item.url === 'https://perfectvisioneyecare.com/blog/') {
          return {
            ...item,
            priority: 0.9,
            changefreq: 'daily',
          };
        }
        // Individual blog posts
        if (item.url.includes('/blog/')) {
          return {
            ...item,
            priority: 0.8,
            changefreq: 'weekly',
          };
        }
        // Default priority for other pages
        return {
          ...item,
          priority: 0.7,
          changefreq: 'weekly',
        };
      },
    }),
  ],

  // Additional SEO-related build settings
  build: {
    // Inline small stylesheets for faster rendering
    inlineStylesheets: 'auto',
  },

  // Prefetch configuration for better UX
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});