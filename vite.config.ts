import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      "^/api/.*": {
        target: process.env.REMOTE ?? "http://localhost/",
        changeOrigin: true,
        cookieDomainRewrite: "localhost",
      },
    },
  },
  plugins: [react(), cssInjectedByJsPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    lib: { entry: "src/main.tsx", formats: ["iife"], name: "app" },
    rollupOptions: {
      output: {
        format: 'iife', // Ensures the output format is IIFE
        inlineDynamicImports: true, // Inline dynamic imports to create a single file
      },
    },
    minify: 'terser',
    terserOptions: {
       compress: {
        drop_console: false,
        drop_debugger: true,
       }
    }
  },
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  assetsInclude: ["scripts/**/*.ts"],
});

