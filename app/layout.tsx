import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Resume Builder – Build a Job-Winning Resume in Minutes",
  description:
    "Create professional CVs, optimize for ATS systems, and get hired faster with AI-powered resume building.",
  keywords: "resume builder, AI resume, CV maker, ATS optimization, job application",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased bg-[#0f0f1a] text-slate-100">
        {children}
      </body>
    </html>
  );
}
