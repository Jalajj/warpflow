import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WarpFlow - AI Automation Agency",
  description: "AI-powered workflows that save time, generate leads, and scale your business. Boutique automation and marketing systems agency.",
  keywords: ["AI automation", "marketing automation", "sales automation", "n8n", "Make", "workflow automation"],
  openGraph: {
    title: "WarpFlow - AI Automation Agency",
    description: "AI-powered workflows that save time, generate leads, and scale your business.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-inter`}>{children}</body>
    </html>
  );
}
