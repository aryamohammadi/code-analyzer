import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "../components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "codelens",
  description: "A Next.js sandbox for exploring and visualizing code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 
        We keep the body minimal and rely on CSS variables + Tailwind
        to provide the dark background (#0a0a0b) and typography.
      */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[color:var(--background)] text-[color:var(--foreground)]`}
      >
        <Header />
        <main className="mx-auto min-h-[calc(100vh-3.5rem)] max-w-6xl px-md py-lg sm:px-lg">
          {children}
        </main>
      </body>
    </html>
  );
}


