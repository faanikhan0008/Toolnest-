import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolnest-sooty-three.vercel.app"), export const metadata: Metadata = {
  metadataBase: new URL("https://toolnest-sooty-three.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
  title: { default: "ToolNest — Free Online Tools for Everyday Work", template: "%s | ToolNest" },
  description: "Simple, secure and useful free online tools for PDFs, images, text and productivity. Get work done faster with ToolNest.",
  applicationName: "ToolNest",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", siteName: "ToolNest",
    title: "ToolNest — Free Online Tools for Everyday Work",
    description: "PDF, image, text and productivity tools in one simple workspace."
  },
  twitter: { card: "summary_large_image", title: "ToolNest — Free Online Tools", description: "Useful online tools to make your work easier." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
