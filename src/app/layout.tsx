import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Header, Footer } from "@/components/shared";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HireShield - AI-Based Fake Job Post Detector",
  description: "Protect yourself from job scams with our advanced AI-powered detection system. HireShield uses machine learning to analyze job postings and identify potential fraud indicators.",
  keywords: ["Job Scam Detector", "AI Job Analysis", "Fake Job Detection", "Job Fraud Prevention", "Machine Learning", "Career Security"],
  authors: [{ name: "HireShield Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "HireShield - AI-Based Fake Job Post Detector",
    description: "Protect yourself from job scams with our advanced AI-powered detection system.",
    url: "https://hireshield.com",
    siteName: "HireShield",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HireShield - AI-Based Fake Job Post Detector",
    description: "Protect yourself from job scams with our advanced AI-powered detection system.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
