export default defineNuxtConfig({
  ssr: false, // SPA mode

  modules: ['@nuxtjs/tailwindcss', 'nuxt-single-html'],

  css: ['~/assets/index.css'],

  router: {
    options: {
      hashMode: true, // Use hash-based routing for file:// protocol support
    },
  },

  app: {
    // Keep '/': with './' nuxt generate emits a "Redirecting..." stub instead of the app.
    // The output is one inlined HTML file, so only the favicon needs a relative path.
    baseURL: '/',
    head: {
      htmlAttrs: {
        lang: '',
        class: 'dark', // Dark mode by default
      },
      title: 'Lightning Receipt',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [{ rel: 'icon', href: './favicon.ico' }],
    },
  },

  components: {
    dirs: [
      {
        path: '~/components',
        pathPrefix: false,
        extensions: ['.vue'],
        ignore: ['**/ui/**/index.ts'],
      },
      {
        path: '~/components/ui',
        pathPrefix: false,
        extensions: ['.vue'],
        ignore: ['**/index.ts'],
      },
    ],
  },

  devtools: { enabled: true },

  typescript: {
    strict: true,
    typeCheck: false, // Disable for now due to component import issues
  },

  vite: {
    resolve: {
      alias: {
        '@': '/src', // Maintain compatibility
      },
    },
  },

  compatibilityDate: '2026-02-07',
})
