
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolnest-sooty-three.vercel.app"),

  title: {
    default: "ToolNest Free - Free Online Tools",
    template: "%s | ToolNest Free",
  },

  description:
    "Use free online tools for PDF conversion, image editing, text processing, calculations and productivity. Fast, simple and free tools for everyday work.",

  applicationName: "ToolNest Free",

  verification: {
    google: "Y0OU5uTKLu8DNl1e61GMawxFhH3zR5IGsR1VBW1D8yPg",
  },

  keywords: [
    "ToolNest Free",
    "free online tools",
    "PDF tools",
    "PDF converter",
    "image tools",
    "image compressor",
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

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ToolNest Free",
    title: "ToolNest Free - Free Online Tools",
    description:
      "Convert PDFs, edit images, format text and use helpful productivity tools in one simple workspace.",
  },

  twitter: {
    card: "summary_large_image",
    title: "ToolNest Free - Free Online Tools",
    description:
      "Free online PDF, image, text and productivity tools. Get your work done faster with ToolNest Free.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-056V9HEV5X"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-056V9HEV5X');
          `}
        </Script>
      </body>
    </html>
  );
}
