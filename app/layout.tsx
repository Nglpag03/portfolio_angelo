import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Angelo Paguila — Full-Stack Developer",
  description:
    "Full-stack developer building web and mobile apps with React, Next.js, and Supabase. CS student at Cagayan State University, graduating 2026.",
  openGraph: {
    title: "Angelo Paguila — Full-Stack Developer",
    description: "React · Next.js · React Native · Supabase",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}