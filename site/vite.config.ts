import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "connect-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

function contentSecurityPolicyMetaTagPlugin(): Plugin {
  return {
    name: "content-security-policy-meta-tag",
    apply: "build",
    transformIndexHtml() {
      return [
        {
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: contentSecurityPolicy },
          injectTo: "head-prepend",
        },
      ];
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), contentSecurityPolicyMetaTagPlugin()],
  build: {
    modulePreload: { polyfill: false },
    assetsInlineLimit: 0,
  },
});
