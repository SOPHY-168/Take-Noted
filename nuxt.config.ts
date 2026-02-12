// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2026-02-11',

  devtools: { enabled: true },

  css: ['~/assets/main.css'],

  app: {
    head: {
      title: 'Noted', // 👈 Change browser tab name here

      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],

      link: [
        // ✅ Favicon (make sure file is in /public)
        {
          rel: 'icon',
          type: 'image/png',
          href: 'https://static.vecteezy.com/system/resources/previews/040/248/872/non_2x/notes-icon-logo-design-template-vector.jpg',
        },

        // Google Fonts
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href:
            'https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;500;600;700;900&display=swap',
        },
      ],
    },
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  devServer: {
    port: 3000,
    host: 'localhost'
  },

  modules: ['@prisma/nuxt', '@vueuse/nuxt'],
})

