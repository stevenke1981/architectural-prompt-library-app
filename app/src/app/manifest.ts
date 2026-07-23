import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "建築 AI 提示詞圖庫",
    short_name: "提示詞圖庫",
    description: "可離線使用的建築 AI 提示詞管理工具",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f1e9",
    theme_color: "#9c4e3c",
    lang: "zh-Hant-TW",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
