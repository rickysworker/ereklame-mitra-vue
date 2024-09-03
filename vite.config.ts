import { fileURLToPath, URL } from "node:url";

import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";

// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd());

//   return {
//     plugins: [vue()],
//     resolve: {
//       alias: {
//         "vue-i18n": "vue-i18n/dist/vue-i18n.cjs.js",
//         "@": fileURLToPath(new URL("./src", import.meta.url)),
//       },
//     },
//     base: `/ereklame-cms/${mode}/`,
//     build: {
//       chunkSizeWarningLimit: 3000,
//       outDir: `dist/${mode}`
//     },
//     server: {
//       host: true,
//       port: 8081,
//       proxy: {
//        '/api': "https://jakaset.jakarta.go.id/reklame-api/st"
//       }
//     },
//   };
// });


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const baseConfig = {
    plugins: [vue()],
    resolve: {
      alias: {
        "vue-i18n": "vue-i18n/dist/vue-i18n.cjs.js",
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    base: `/ereklame-mitra/${mode}/`,
    build: {
      chunkSizeWarningLimit: 3000,
      outDir: `dist/${mode}`
    },
    server: {
      host: true,
      port: 8081,
    },
  };

  if (mode === 'development') {
    return {
      ...baseConfig,
      server: {
        host: true,
        port: 8081,
        proxy: {
          '/api': "https://jakaset.jakarta.go.id/reklame-api/st"
          // "/api": "http://localhost:8080/",
          // "/files": "http://localhost:8080/",
        }
      },
    };
  } else if (mode === 'staging') {
    console.log(mode)
    return {
      ...baseConfig,
      base: `/ereklame-mitra/st/`,
    }
  } else {
    return {
      ...baseConfig,
    }
  }
});
