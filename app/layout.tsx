
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolnest-sooty-three.vercel.app"),

  title: {
    default: "ToolNest - Free Online Tools for Everyday Work",
    template: "%s | ToolNest",
  },

  description:
    "Use free online tools for PDF conversion, image editing, text processing, calculations and productivity. Fast, simple and easy tools with ToolNest.",

  applicationName: "ToolNest",
  verification: {
  google: "YOU0u5TkLu8DNIle61GMwxfWH3zR5lGsRlVBWlD8yPg",
},

  keywords: [
    "ToolNest",
    "free online tools",
    "PDF tools",
    "PDF converter",
    "image tools",
    "image compressor",
    "image resizer",
    "background remover",
    "word counter",
    "JSON formatter",
    "password generator",
    "percentage calculator",
    "age calculator",
    "QR code generator",
    "online productivity tools",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ToolNest",
    title: "ToolNest - Free Online Tools for Everyday Work",
    description:
      "Convert PDFs, edit images, format text and use helpful productivity tools in one simple workspace.",
  },

  twitter: {
    card: "summary_large_image",
    title: "ToolNest - Free Online Tools",
    description:
      "Free online PDF, image, text and productivity tools. Get your work done faster with ToolNest.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

