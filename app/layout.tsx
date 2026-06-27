import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jiasheng-international.vercel.app"),
  title: {
    default: "嘉晟国际 | Hulunbuir Jiasheng International Trade Co., Ltd.",
    template: "%s | 嘉晟国际 Jiasheng International",
  },
  description:
    "呼伦贝尔市嘉晟国际贸易有限公司 — 立足亚洲、布局全球的多元化国际企业集团，业务涵盖智慧城市、能源贸易、机场建设、人工智能、工程建设、建材与矿业开发。A diversified international group operating across smart cities, energy, airports, AI, engineering, building materials and mining.",
  keywords: [
    "嘉晟国际",
    "呼伦贝尔嘉晟",
    "Jiasheng International",
    "smart city",
    "coal trading",
    "airport construction",
    "mining",
    "AI",
    "Mongolia",
    "Inner Mongolia",
  ],
  openGraph: {
    title: "嘉晟国际 | Hulunbuir Jiasheng International Trade Co., Ltd.",
    description:
      "A diversified international group — smart cities, energy, airports, AI, engineering, building materials and mining across Asia and beyond.",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-ink text-fg">{children}</body>
    </html>
  );
}
