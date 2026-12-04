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
  runtimeConfig: {
    public: {
      siteUrl: 'https://blog.jok3r.win',
      siteName: 'Jok3r Blog',
      siteDescription: 'Notes, builds and write-ups from under the big top.',
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Jok3r Blog',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#e4202c' },
      ],
      // Apply the reader's saved deck before first paint (Heart is the :root default)
      script: [
        {
          innerHTML: "try{var d=localStorage.getItem('deck');if(['spade','club','diamond'].indexOf(d)>-1)document.documentElement.classList.add('pal-'+d)}catch(e){}",
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'alternate', type: 'application/rss+xml', title: 'Jok3r Blog', href: '/feed.xml' },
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
    prerender: { crawlLinks: true, routes: ['/', '/tags', '/feed.xml', '/sitemap.xml'] },
  },
})
