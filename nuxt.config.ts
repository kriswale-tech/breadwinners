import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // tailwindcss
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },

  //fonts
  fonts: {
    defaults: {
      weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      styles: ["normal", "italic"],
    },
  },

  // modules
  modules: [
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "v-gsap-nuxt",
    "@nuxtjs/sanity",
  ],

  //Runtime Config
  runtimeConfig: {
    sendchampApiKey: "",
    twilioAccountSid: "",
    twilioAuthToken: "",
    twilioWhatsappNumber: "",
  },

  //Sanity
  sanity: {
    projectId: "4mxxbd7i",
    dataset: "production",
  },
});
