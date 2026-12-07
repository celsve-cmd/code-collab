// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  nitro: {
    prerender: {
      routes: ['/bruker/1', '/bruker/2'],
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/blog/**': { prerender: true },
    '/kontakt': { ssr: false },
  },
})