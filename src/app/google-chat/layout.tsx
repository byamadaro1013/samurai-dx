import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/google-chat/Header";

// next/font/google は Google Fonts の配信形式の変更でビルドが失敗するため、
// Google Fonts を直接読み込み、Tailwind が参照する CSS 変数をここで定義する。
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@600;700&family=Montserrat:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap";

const fontVariables = {
  "--font-montserrat": "'Montserrat'",
  "--font-noto-sans-jp": "'Noto Sans JP'",
  "--font-inter": "'Inter'",
  "--font-zen-kaku": "'Zen Kaku Gothic New'",
} as React.CSSProperties;

export const metadata: Metadata = {
  title:
    "法律事務所特化 Google Chat 導入支援 | 追加コストゼロで事務所のチャット環境を",
  description:
    "Gmail（Google Workspace）に標準搭載されているGoogle Chatで、法律事務所のチャットを追加コストゼロに。Slack・Chatwork・LINE WORKSからの乗り換えによるコスト削減から、スペース設計・履歴移行・守秘義務を前提とした運用ルール整理・定着支援まで、必要な作業をまとめて提供します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="font-montserrat" style={fontVariables}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
