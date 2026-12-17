import { posix } from 'node:path'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
  ],
  css: [
    '~/assets/main.css',
  ],
  experimental: {
    viewTransition: true,
  },
  app: {
    viewTransition: false,
  },
  routeRules: {
    '/': { prerender: true },
  },
  compatibilityDate: '2026-06-30',
  fonts: {
    families: [
      { name: 'Outfit', provider: 'npm', global: true, preload: true },
    ],
  },
  icon: {
    provider: 'none',
    clientBundle: {
      scan: true,
    },
  },
  imports: {
    autoImport: false,
  },
  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
  content: {
    build: {
      markdown: {
        remarkPlugins: {
          'remark-breaks': {},
          'remark-custom-header-id': {},
        },
        rehypePlugins: {
          'rehype-external-links': {
            options: {
              target: '_blank',
              rel: ['noopener', 'noreferrer'],
            },
          },
        },
      },
    },
  },
  hooks: {
    'content:file:afterParse'({ collection, content }) {
      if (collection.name === 'posts' && typeof content.path === 'string') {
        content.path = posix.join('/posts', posix.basename(content.path))
      }
    },
  },
})
