export default defineNuxtConfig({
  compatibilityDate: '2025-10-03',
  
  modules: ['@nuxt/content'],
  
  content: {},
  
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1'
    }
  },
  
  devtools: { enabled: true }
})