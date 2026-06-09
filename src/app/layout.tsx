import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Birthday Nina Igbani | A Journey of Excellence",
  description: "Celebrating Nina Igbani, the most beautiful combination of creativity, intelligence, and kindness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased dark`}
    >
      <body 
        className="min-h-full flex flex-col bg-background text-foreground selection:bg-gold/30"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

