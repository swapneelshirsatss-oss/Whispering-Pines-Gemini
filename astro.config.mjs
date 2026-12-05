// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** @returns {import('astro').AstroIntegration} */
function masterSitemap() {
  return {
    name: 'master-sitemap-generator',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const indexPath = path.join(distDir, 'sitemap-index.xml');
        const masterPath = path.join(distDir, 'sitemap.xml');
        if (fs.existsSync(indexPath)) {
          fs.copyFileSync(indexPath, masterPath);
          console.log('[master-sitemap] Successfully created master sitemap.xml from sitemap-index.xml');
        }
      }
    }
  };
}

/** @returns {import('astro').AstroIntegration} */
function indexNowIntegration() {
  const INDEXNOW_KEY = '8f3d1b7e4a9c2d5e6f8a0b1c2d3e4f5a';
  const HOST = 'whisperingpinesresort.in';
  const SITE_URL = 'https://whisperingpinesresort.in';

  const excludedRedirectPaths = new Set([
    '/404/',
    '/kainchi-dham-stay/',
    '/resort-near-nainital/',
    '/book-direct/',
    '/corporate-retreats-mukteshwar/',
    '/stay-near-mukteshwar-kainchi-dham/',
    '/blog/stay-near-mukteshwar-kainchi-dham/',
    '/blog/hotel-near-kainchi-dham/',
    '/himalayan-view-resort-uttarakhand/',
    '/resort-near-mukteshwar/',
    '/blog/resort-near-mukteshwar/',
    '/why-ramgarh-is-the-fruit-bowl-of-kumaon/',
    '/blog/why-ramgarh-is-the-fruit-bowl-of-kumaon/',
    '/ramgarh-fruit-bowl-of-kumaon/',
    '/blog/clarks-exotica-resort-ramgarh-mukteshwar/',
    '/clarks-exotica-resort-ramgarh-mukteshwar/',
    '/blog/clarks-exotica-transition/',
    '/about/',
    '/contact/',
    '/amenities/',
    '/services/',
    '/experiences/',
    '/stay/',
    '/rooms/',
    '/villa/',
    '/villas/',
    '/gallaery/'
  ]);

  return {
    name: 'indexnow-integration',
    hooks: {
      'astro:build:done': async ({ pages }) => {
        if (process.env.SKIP_INDEXNOW) {
          console.log('[IndexNow] Skipped (SKIP_INDEXNOW is set).');
          return;
        }
        const urlList = (pages || [])
          .map(p => {
            // The homepage has an empty pathname; treat it as '/' so it gets submitted too
            const rawPath = '/' + (p.pathname || '').replace(/^\//, '');
            if (!rawPath || rawPath.includes('404')) return '';
            const normalizedPath = rawPath.endsWith('/') ? rawPath : rawPath + '/';
            if (excludedRedirectPaths.has(normalizedPath)) return '';
            return `${SITE_URL}${normalizedPath}`;
          })
          .filter(Boolean);

        const list = Array.from(new Set(urlList));
        if (list.length === 0) return;

        const payload = {
          host: HOST,
          key: INDEXNOW_KEY,
          keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
          urlList: list
        };

        const endpoints = [
          { name: 'Central Gateway', url: 'https://api.indexnow.org/indexnow' },
          { name: 'Bing Direct', url: 'https://www.bing.com/indexnow' }
        ];

        console.log(`[IndexNow] Submitting instant indexing request for ${payload.urlList.length} pages...`);

        for (const ep of endpoints) {
          try {
            const res = await fetch(ep.url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json; charset=utf-8' },
              body: JSON.stringify(payload)
            });
            if (res.ok || res.status === 200 || res.status === 202) {
              console.log(`[IndexNow] [${ep.name}] [OK] Instant URL indexing payload submitted successfully (HTTP ${res.status}).`);
            } else {
              console.log(`[IndexNow] [${ep.name}] Notification status HTTP ${res.status}`);
            }
          } catch (err) {
            console.warn(`[IndexNow] [${ep.name}] Ping deferred:`, err instanceof Error ? err.message : String(err));
          }
        }
      }
    }
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://whisperingpinesresort.in',
  trailingSlash: 'always',
  redirects: {
    '/stay-near-mukteshwar-kainchi-dham': '/blog/best-resort-to-stay-near-mukteshwar/',
    '/blog/stay-near-mukteshwar-kainchi-dham': '/blog/best-resort-to-stay-near-mukteshwar/',
    '/blog/hotel-near-kainchi-dham': '/blog/resort-stay-near-kainchi-dham/',
    '/himalayan-view-resort-uttarakhand': '/blog/himalayan-view-resort-uttarakhand/',
    '/resort-near-mukteshwar': '/blog/best-resort-to-stay-near-mukteshwar/',
    '/blog/resort-near-mukteshwar': '/blog/best-resort-to-stay-near-mukteshwar/',
    '/why-ramgarh-is-the-fruit-bowl-of-kumaon': '/blog/ramgarh-fruit-bowl-of-kumaon/',
    '/blog/why-ramgarh-is-the-fruit-bowl-of-kumaon': '/blog/ramgarh-fruit-bowl-of-kumaon/',
    '/ramgarh-fruit-bowl-of-kumaon': '/blog/ramgarh-fruit-bowl-of-kumaon/',
    '/blog/clarks-exotica-resort-ramgarh-mukteshwar': '/about-whispering-pines-resort-ramgarh/',
    '/clarks-exotica-resort-ramgarh-mukteshwar': '/about-whispering-pines-resort-ramgarh/',
    '/blog/clarks-exotica-transition': '/about-whispering-pines-resort-ramgarh/',
    '/about': '/about-whispering-pines-resort-ramgarh/',
    '/contact': '/contact-whispering-pines-resort-mukteshwar/',
    '/amenities': '/resort-amenities-mukteshwar/',
    '/services': '/resort-services-ramgarh/',
    '/experiences': '/things-to-do-near-mukteshwar/',
    '/stay': '/suites-cottages-ramgarh-resort/',
    '/rooms': '/suites-cottages-ramgarh-resort/',
    '/villa': '/private-villas-near-nainital/',
    '/villas': '/private-villas-near-nainital/',
    '/gallaery': '/gallery/',
    '/book-direct': '/book-now/',
  },
  integrations: [
    react(),
    sitemap({
      lastmod: new Date(),
      filter: (page) =>
        !page.includes('/corporate-retreats-mukteshwar') &&
        !page.includes('/book-direct') &&
        !page.includes('/kainchi-dham-stay') &&
        !page.includes('/resort-near-nainital') &&
        !page.includes('/404'),
    }),
    masterSitemap(),
    indexNowIntegration(),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        limitInputPixels: false,
      },
    },
  },
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
          }
        }
      }
    }
  }
});
