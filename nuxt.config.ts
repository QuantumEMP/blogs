import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css', '~/assets/css/blog.css'],
  content: {
    build: {
      markdown: {
        highlight: { theme: 'github-light' },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  site: { url: 'https://blog.jok3r.win' },
  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'pal-heart' },
      title: 'Jok3r Blog',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&family=DM+Serif+Display&family=DM+Serif+Text:ital@0;1&family=Kings&family=Rye&display=swap',
        },
      ],
    },
  },
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/tags'] },
  },
})
