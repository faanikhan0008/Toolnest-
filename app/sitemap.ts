import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://toolnest-sooty-three.vercel.app";

  const tools = [
    "pdf-to-word",
    "image-to-text",
    "image-compressor",
    "background-remover",
    "pdf-to-jpg",
    "ai-image-enhancer",
    "qr-code-generator",
    "word-counter",
    "jpg-to-png",
    "png-to-jpg",
    "pdf-compressor",
    "image-resizer",
    "pdf-merger",
    "pdf-splitter",
    "resume-builder",
    "text-to-pdf",
    "age-calculator",
    "percentage-calculator",
    "json-formatter",
    "password-generator",
  ];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    ...tools.map((tool) => ({
      url: `${baseUrl}/tools/${tool}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
