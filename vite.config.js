import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages 部署在 https://<帳號>.github.io/<repo>/ 之下，
// 因此 base 需設成 "/<repo>/"。請把下方 REPO_NAME 改成你的 repository 名稱。
// 若你之後改用自訂網域或部署到根目錄，把 base 改回 "/" 即可。
const REPO_NAME = "fruitsales";

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === "production" ? `/${REPO_NAME}/` : "/",
});
