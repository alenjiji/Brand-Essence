import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Brand Essence — production landing site.
// Vite + React + TypeScript. Framer Motion drives the (restrained) motion.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,            // bind 0.0.0.0 so cloudflared (and LAN) can reach it
    port: 5173,
    strictPort: true,      // fail loudly instead of silently bumping the port
    open: true,

    // Fixes the "Blocked request. This host is not allowed." screen.
    // Cloudflare quick tunnels hand out a random *.trycloudflare.com each run,
    // so allow the whole suffix rather than one hostname:
    allowedHosts: [".trycloudflare.com"],
    // Named tunnel on your own domain? add it too, e.g. ".yourdomain.com"
    // Throwaway dev only and don't care? allowedHosts: true  // allows any host

    hmr: {
      clientPort: 443,     // cloudflared terminates TLS on 443
      protocol: "wss",
    },
  },
  build: {
    target: "es2020",
    outDir: "dist",
    sourcemap: false,
  },
});
