import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Web3Provider } from "@/providers/Web3Provider";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WojakChatbot } from "@/components/chatbot/WojakChatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WojakDAO",
  description: "Community-governed DAO platform",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900 dark:bg-zinc-950 dark:text-white`}
      >
        <ThemeProvider>
          <Web3Provider>
            <PreviewBanner />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WojakChatbot />
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
