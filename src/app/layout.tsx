import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getProfile, siteUrl } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateMetadata(): Metadata {
  const profile = getProfile();
  const title = `${profile.name} | ${profile.role}`;
  return {
    metadataBase: new URL(siteUrl()),
    title,
    description: profile.tagline,
    authors: [{ name: profile.name }],
    alternates: { canonical: "/" },
    openGraph: { type: "profile", title, description: profile.tagline, url: "/", siteName: profile.name },
    twitter: { card: "summary_large_image", title, description: profile.tagline },
  };
}

export const viewport: Viewport = {
  themeColor: "#141414",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
