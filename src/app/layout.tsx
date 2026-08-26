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
  metadataBase: new URL("https://vishivpanchal.dev"),

  title: {
    default: "Vishiv Panchal | Software Engineer",
    template: "%s | Vishiv Panchal",
  },

  description:
    "Vishiv Panchal is a Software Engineer with experience in backend systems, AI/ML, Generative AI and distributed applications. M.Tech in Robotics and AI from IIT Guwahati.",

  keywords: [
    "Vishiv Panchal",
    "Software Engineer",
    "Backend Engineer",
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "IIT Guwahati",
    "HCLTech",
  ],

  authors: [
    {
      name: "Vishiv Panchal",
    },
  ],

  creator: "Vishiv Panchal",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Vishiv Panchal | Software Engineer",
    description:
      "Software Engineer specializing in backend systems, AI/ML, Generative AI and distributed applications.",
    type: "website",
    locale: "en_IN",
    siteName: "Vishiv Panchal",
    url: "https://vishivpanchal.dev",
  },

  twitter: {
    card: "summary_large_image",
    title: "Vishiv Panchal | Software Engineer",
    description:
      "Software Engineer specializing in backend systems, AI/ML and Generative AI.",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
