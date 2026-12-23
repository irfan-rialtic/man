import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep the CRA-era env var names (REACT_APP_*) so existing .env files keep working.
  envPrefix: "REACT_APP_",
  // 3D model files imported from src/ are emitted as static assets.
  assetsInclude: ["**/*.fbx", "**/*.glb"],
  server: { port: 3000, open: true },
  preview: { port: 3000 },
  build: {
    // Same output folder as react-scripts, so deployment doesn't change.
    outDir: "build",
    sourcemap: false,
    // three.js is ~1 MB minified on its own; it's split into its own chunk below.
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      output: {
        // Big libraries get their own long-cacheable chunks, so a content change
        // doesn't make visitors re-download them.
        codeSplitting: {
          groups: [
            { name: "three", priority: 1, test: /node_modules[\\/](three|three-stdlib|@react-three|@monogrid|maath|meshline|camera-controls|troika-[^\\/]+|stats-gl|detect-gpu|hls\.js|@mediapipe)[\\/]/ },
            { name: "lottie", priority: 2, test: /node_modules[\\/](lottie-web|@lordicon)[\\/]/ },
            { name: "react", priority: 3, test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
});
