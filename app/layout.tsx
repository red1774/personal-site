import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import FilmCursor from "@/components/FilmCursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-editorial-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reidbean.im"),
  title: {
    default: "Reid Feng · AI Application & RAG Engineer",
    template: "%s · Reid Feng",
  },
  description:
    "Reid Feng — AI Application Engineer, RAG Engineer & AI Solutions Engineer in Shanghai. 企业级 AI 知识库、RAG 工程与智能硬件交付。",
  alternates: {
    canonical: "/",
    languages: {
      "zh-CN": "/zh",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    url: "https://reidbean.im",
    siteName: "Reid Feng",
    title: "Reid Feng · AI Application & RAG Engineer",
    description:
      "Enterprise AI Knowledge Base & RAG Engineering × Automotive Smart Hardware Rigor.",
    images: [{ url: "/ocean-hero.jpg", width: 1408, height: 768 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <FilmCursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
