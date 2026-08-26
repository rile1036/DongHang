import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const staticEntries = [
  "assets",
  "images",
  "ability-images",
  "avatar-images",
  "character-images",
  "equipment-images",
  "site-images",
  ".nojekyll",
];

function copyStaticEntries() {
  return {
    name: "copy-tw-static-entries",
    closeBundle() {
      for (const entry of staticEntries) {
        const from = resolve(entry);
        if (!existsSync(from)) continue;
        cpSync(from, resolve("dist", entry), { recursive: true });
      }
    },
  };
}

export default defineConfig({
  base: "/DongHang/",
  plugins: [react(), copyStaticEntries()],
});
