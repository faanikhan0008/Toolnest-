export type Tool = {
  name: string; description: string; category: string; slug: string;
  icon: string; tag?: string; status: "planned" | "client" | "api";
};

export const tools: Tool[] = [
  { name: "PDF to Word", description: "Turn PDF documents into editable Word files.", category: "PDF Tools", slug: "pdf-to-word", icon: "FileText", tag: "Popular", status: "planned" },
  { name: "Image to Text (OCR)", description: "Extract readable text from images and scans.", category: "Image Tools", slug: "image-to-text", icon: "ScanText", tag: "Popular", status: "planned" },
  { name: "Image Compressor", description: "Reduce image file size while preserving quality.", category: "Image Tools", slug: "image-compressor", icon: "ImageDown", tag: "Popular", status: "planned" },
  { name: "Background Remover", description: "Remove image backgrounds for clean cutouts.", category: "AI Tools", slug: "background-remover", icon: "Eraser", status: "api" },
  { name: "PDF to JPG", description: "Convert PDF pages into high-quality images.", category: "PDF Tools", slug: "pdf-to-jpg", icon: "Images", status: "planned" },
  { name: "AI Image Enhancer", description: "Improve image clarity and upscale details.", category: "AI Tools", slug: "ai-image-enhancer", icon: "Sparkles", status: "api" },
  { name: "QR Code Generator", description: "Create QR codes for links, contact details and more.", category: "Productivity", slug: "qr-code-generator", icon: "QrCode", status: "client" },
  { name: "Word Counter", description: "Count words, characters, sentences and reading time.", category: "Text Tools", slug: "word-counter", icon: "WholeWord", status: "client" },
  { name: "JPG to PNG", description: "Convert JPG images to PNG format.", category: "Image Tools", slug: "jpg-to-png", icon: "FileImage", status: "client" },
  { name: "PNG to JPG", description: "Convert PNG images to compact JPG files.", category: "Image Tools", slug: "png-to-jpg", icon: "FileImage", status: "client" },
  { name: "PDF Compressor", description: "Make PDF files smaller for sharing and storage.", category: "PDF Tools", slug: "pdf-compressor", icon: "FileArchive", status: "planned" },
  { name: "Image Resizer", description: "Resize images to exact dimensions in seconds.", category: "Image Tools", slug: "image-resizer", icon: "Maximize2", status: "client" },
  { name: "PDF Merger", description: "Combine multiple PDF files into one document.", category: "PDF Tools", slug: "pdf-merger", icon: "Files", status: "planned" },
  { name: "PDF Splitter", description: "Extract selected pages from a PDF document.", category: "PDF Tools", slug: "pdf-splitter", icon: "Scissors", status: "planned" },
  { name: "Resume Builder", description: "Create a polished, ATS-friendly resume.", category: "Productivity", slug: "resume-builder", icon: "BriefcaseBusiness", status: "planned" },
  { name: "Text to PDF", description: "Turn plain text into a clean PDF document.", category: "PDF Tools", slug: "text-to-pdf", icon: "FileOutput", status: "client" },
  { name: "Age Calculator", description: "Calculate age in years, months and days.", category: "Productivity", slug: "age-calculator", icon: "CalendarDays", status: "client" },
  { name: "Percentage Calculator", description: "Solve common percentage calculations quickly.", category: "Productivity", slug: "percentage-calculator", icon: "Percent", status: "client" },
  { name: "JSON Formatter", description: "Format, validate and tidy JSON data.", category: "Text Tools", slug: "json-formatter", icon: "Braces", status: "client" },
  { name: "Password Generator", description: "Generate strong random passwords in your browser.", category: "Productivity", slug: "password-generator", icon: "KeyRound", status: "client" }
];