import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig } from "vite";

// 仅在 Manus 平台环境中加载 Manus 运行时插件
let plugins = [react(), tailwindcss(), jsxLocPlugin()];

try {
  // 尝试加载 Manus 插件（仅在 Manus 平台环境中可用）
  const { vitePluginManusRuntime } = require("vite-plugin-manus-runtime");
  plugins.push(vitePluginManusRuntime());
} catch (e) {
  // 本地开发环境中不需要 Manus 插件
  console.log("[Vite] Running in local development mode (Manus plugin not available)");
}

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve((import.meta.dirname || process.cwd()), "client", "src"),
      "@shared": path.resolve((import.meta.dirname || process.cwd()), "shared"),
      "@assets": path.resolve((import.meta.dirname || process.cwd()), "attached_assets"),
    },
  },
  envDir: path.resolve((import.meta.dirname || process.cwd()) || process.cwd()),
  root: path.resolve((import.meta.dirname || process.cwd()) || process.cwd(), "client"),
  publicDir: path.resolve((import.meta.dirname || process.cwd()) || process.cwd(), "client", "public"),
  build: {
    outDir: path.resolve((import.meta.dirname || process.cwd()) || process.cwd(), "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: false,
      allow: ["."],
    },
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path,
      },
    },
  },
});
