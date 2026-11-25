import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dmsodiq.xyz"),
  title: "Sodiq Muhammed — Frontend Engineer (React · TypeScript · Next.js)",
  description:
    "Frontend engineer building production web applications with React, TypeScript and Next.js. Shipped dashboards and business platforms for fintech, marketing and education clients. Based in Lagos, Nigeria, open to remote roles.",
  keywords: [
    "Sodiq Muhammed",
    "Frontend Engineer",
    "React Engineer",
    "TypeScript",
    "Next.js",
    "React Developer Lagos",
    "Frontend Developer Nigeria",
    "Remote Frontend Engineer",
    "React TypeScript Next.js",
  ],
  authors: [{ name: "Sodiq Muhammed" }],
  alternates: {
    canonical: "https://dmsodiq.xyz",
  },
  openGraph: {
    title: "Sodiq Muhammed — Frontend Engineer",
    description:
      "I build production web applications with React, TypeScript and Next.js — complex dashboards, business workflows and responsive product interfaces.",
    type: "website",
    locale: "en_US",
    url: "https://dmsodiq.xyz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sodiq Muhammed — Frontend Engineer",
    description:
      "I build production web applications with React, TypeScript and Next.js — complex dashboards, business workflows and responsive product interfaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  var resolved = theme;
                  if (theme === 'system') {
                    resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.setAttribute('data-theme', resolved);
                } catch(e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
        <link rel="alternate" type="application/rss+xml" title="Sodiq Muhammed — Blog" href="/feed.xml" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
