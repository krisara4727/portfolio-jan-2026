import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishna Chivte | Senior Full-Stack Engineer",
  description:
    "Software Engineer with 4+ years of experience building scalable web applications using React, Next.js, Node.js, and NestJS. Specialized in performance optimization, BFF architecture, and modern UI/UX.",
  keywords: [
    "Krishna Chivte",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "TypeScript",
  ],
  authors: [{ name: "Krishna Chivte" }],
  creator: "Krishna Chivte",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio1-two-gules.vercel.app/",
    title: "Krishna Chivte | Senior Full-Stack Engineer",
    description:
      "Software Engineer with 4+ years of experience building scalable web applications",
    siteName: "Krishna Chivte Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Chivte | Senior Full-Stack Engineer",
    description:
      "Software Engineer with 4+ years of experience building scalable web applications",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
