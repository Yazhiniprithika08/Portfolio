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
  title: "Yazhini Prithika K | Java Full Stack & AI Developer Portfolio",
  description:
    "Official portfolio of Yazhini Prithika K - B.Tech CSBS Student, Java Full Stack Developer, Spring Boot Specialist & AI/ML Engineer.",
  keywords: [
    "Yazhini Prithika K",
    "Java Developer",
    "Spring Boot Developer",
    "AI ML Engineer",
    "Portfolio",
    "Computer Science and Business Systems",
    "Full Stack Developer"
  ],
  authors: [{ name: "Yazhini Prithika K" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#050816] text-white selection:bg-[#6c63ff]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
