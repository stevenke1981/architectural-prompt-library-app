import "./globals.css";
import type { ReactNode } from "react";
import type { Viewport } from "next";

export const metadata = {
  title: "建築 AI 提示詞圖庫",
  description: "建築、室內與景觀 AI 提示詞管理工具",
  manifest: "/manifest.webmanifest",
  applicationName: "建築 AI 提示詞圖庫",
};

export const viewport: Viewport = { themeColor: "#f4f1e9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant-TW" data-theme="system">
      <body>{children}</body>
    </html>
  );
}
