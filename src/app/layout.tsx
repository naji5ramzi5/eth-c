import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "REMIX COMPILER - Solidity IDE",
  description: "A powerful web-based development environment for creating, testing, and deploying smart contracts on Ethereum and other EVM-compatible blockchain networks.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23007ACC' stroke-width='2'><path d='M16 18l6-6-6-6'/><path d='M8 6l-6 6 6 6'/></svg>",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ background: '#1E1E1E', color: '#FFFFFF', margin: 0, padding: 0 }}
      >
        {children}
      </body>
    </html>
  );
}