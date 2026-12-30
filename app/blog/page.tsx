
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  BookOpen,
  Clock,
  CalendarDays,
  Sparkles,
  FileText,
  Image as ImageIcon,
  QrCode,
  ShieldCheck,
  Zap,
  X
} from "lucide-react";

const articles = [
  {
    id: 1,
    category: "PDF Guides",
    title: "How to Convert PDF to Word for Free",
    description:
      "Learn how to convert PDF documents into editable Word files with a simple online process.",
    icon: FileText,
    time: "5 min read",
    content: [
      "PDF files are useful for sharing documents, but editing them can sometimes be difficult. Converting a PDF into a Word document makes it easier to update text, format content and make changes.",
      "Open the PDF to Word tool on ToolNest. Select your PDF document and follow the conversion instructions. Once processing is complete, download your converted document.",
      "Always check the converted document to make sure the formatting, tables and images appear correctly."
    ]
  },
  {
    id: 2,
    category: "Image Guides",
    title: "How to Compress Images Without Losing Quality",
    description:
      "Discover simple ways to reduce image file sizes and make your website faster.",
    icon: ImageIcon,
    time: "4 min read",
    content: [
      "Large image files can take longer to upload and may slow down a website. Image compression helps reduce file size while maintaining useful visual quality.",
      "Open the Image Compressor on ToolNest. Upload your image, select the available compression settings and process the image.",
      "Compare the original and compressed image before downloading to make sure the result meets your requirements."
    ]
  },
  {
    id: 3,
    category: "Technology",
    title: "How to Create a QR Code Online for Free",
    description:
      "Create QR codes for links, websites and useful information in just a few steps.",
    icon: QrCode,
    time: "4 min read",
    content: [
      "QR codes make sharing information quick and convenient. People can scan a code using their smartphone camera to open a website or access information.",
      "Visit the QR Code Generator on ToolNest. Enter the information or website link you want to share and generate your QR code.",
      "Download the QR code and test it with a smartphone before printing or sharing it."
    ]
  },
  {
    id: 4,
    category: "Productivity",
    title: "How to Create a Professional Resume Online",
    description:
      "Understand the essential sections of a professional resume and how to organize them.",
    icon: FileText,
    time: "6 min read",
    content: [
      "A professional resume helps introduce your skills, education and work experience to potential employers.",
      "Include your contact information, professional summary, skills, education and relevant work experience. Keep the information accurate and easy to read.",
      "Before sending your resume, proofread it carefully and save a clean PDF copy."
    ]
  },
  {
    id: 5,
    category: "Security",
    title: "How to Create a Strong and Secure Password",
    description:
      "Learn practical password security habits to help protect your online accounts.",
    icon: ShieldCheck,
    time: "5 min read",
    content: [
      "Strong passwords are an important part of protecting online accounts. Avoid simple passwords, common words and personal information.",
      "Use long, unique passwords for different accounts. A password manager can help you create and manage them.",
      "Enable two-factor authentication wherever possible and never share your passwords with anyone."
    ]
  },
  {
    id: 6,
    category: "Productivity",
    title: "10 Free Online Tools to Save Time Every Day",
    description:
      "Explore useful online tools that can make everyday digital tasks easier.",
    icon: Zap,
    time: "7 min read",
    content: [
      "Online tools can help simplify everyday tasks without requiring complicated software installations.",
      "PDF converters, image compressors, QR code generators, word counters and calculators are useful examples of tools that can save time.",
      "ToolNest brings practical digital utilities together in one convenient workspace. Explore the available tools and choose the ones that suit your needs."
    ]
  }
];

const categories = [
  "All Articles",
  "PDF Guides",
  "Image Guides",
  "Technology",
  "Productivity",
  "Security"
];

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Articles");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = articles.filter((article) => {
    const matchesCategory =
      category === "All Articles" || article.category === category;

    const matchesSearch =
      `${article.title} ${article.description} ${article.category}`
        .toLowerCase()
        .includes(query.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const currentArticle = articles.find(
    (article) => article.id === selected
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white">
              <Zap size={22} fill="currentColor" />
            </span>
            <span className="text-xl font-black text-[#14213d]">
              Tool<span className="text-indigo-600">Nest</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <Link href="/" className="hover:text-indigo-600">
              Home
            </Link>
            <Link href="/#tools" className="hover:text-indigo-600">
              Tools
            </Link>
            <Link href="/blog" className="text-indigo-600">
              Blog
            </Link>
            <Link href="/about" className="hover:text-indigo-600">
              About
            </Link>
            <Link href="/contact" className="hover:text-indigo-600">
              Contact
            </Link>
          </nav>

          <Link
            href="/#tools"
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Explore Tools
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#14213d] px-5 py-20 text-white sm:py-28">

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-200">
            <Sparkles size={15} />
            ToolNest Knowledge Hub
          </span>

          <h1 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
            Learn More.
            <span className="block text-indigo-400">
              Work Smarter.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Discover helpful guides, technology tips and practical tutorials
            to make your everyday digital work easier.
          </p>

          <a
            href="#articles"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-700 transition hover:bg-indigo-50"
          >
            Explore Articles
            <ArrowRight size={18} />
          </a>

          <div className="mt-12 flex flex-wrap justify-center gap-7 text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <BookOpen size={17} /> Helpful Guides
            </span>
            <span className="flex items-center gap-2">
              <Zap size={17} /> Practical Tips
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} /> Useful Knowledge
            </span>
          </div>

        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="mx-auto max-w-7xl px-5 py-16 sm:py-20">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
              Our Knowledge Hub
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#14213d] sm:text-4xl">
              Latest Articles
            </h2>

            <p className="mt-3 text-slate-500">
              Learn something useful with our easy-to-follow guides.
            </p>
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
            />
          </div>

        </div>

        {/* Categories */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
                category === item
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {category === "All Articles" && !query && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 md:grid md:grid-cols-2">

            <div className="flex min-h-64 items-center justify-center bg-gradient-to-br from-indigo-600 to-violet-800 p-10 text-white">
              <div className="text-center">
                <FileText size={75} className="mx-auto opacity-90" />
                <p className="mt-5 text-sm font-bold uppercase tracking-widest text-indigo-200">
                  Featured Guide
                </p>
                <h3 className="mt-2 text-2xl font-black">
                  PDF Made Simple
                </h3>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">

              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
                Featured Article
              </span>

              <h3 className="mt-4 text-2xl font-black text-[#14213d]">
                {articles[0].title}
              </h3>

              <p className="mt-4 leading-7 text-slate-500">
                {articles[0].description}
              </p>

              <button
                onClick={() => setSelected(1)}
                className="mt-7 flex w-fit items-center gap-2 font-bold text-indigo-600 hover:text-indigo-800"
              >
                Read Full Article <ArrowRight size={18} />
              </button>

            </div>
          </div>
        )}

        {/* Article Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {filtered.map((article) => {
            const Icon = article.icon;

            return (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-indigo-50 to-violet-100">
                  <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-indigo-600 shadow-sm transition group-hover:scale-110">
                    <Icon size={38} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">

                  <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    {article.category}
                  </span>

                  <h3 className="mt-4 text-xl font-extrabold leading-7 text-[#14213d]">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">

                    <span className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock size={14} />
                      {article.time}
                    </span>

                    <button
                      onClick={() => setSelected(article.id)}
                      className="flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      Read Article <ArrowRight size={16} />
                    </button>

                  </div>

                </div>
              </article>
            );
          })}

        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Search className="mx-auto text-slate-400" size={35} />
            <h3 className="mt-4 text-lg font-bold text-[#14213d]">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All Articles");
              }}
              className="mt-5 font-bold text-indigo-600"
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* Newsletter-style CTA */}
      <section className="mx-5 mb-16 rounded-3xl bg-[#14213d] px-6 py-14 text-center text-white sm:mx-auto sm:max-w-7xl sm:px-12">

        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-indigo-500/20 text-indigo-300">
          <Sparkles size={28} />
        </span>

        <h2 className="mt-5 text-3xl font-black">
          Make Every Task Easier
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
          Explore our collection of free online tools and discover
          simple ways to improve your everyday productivity.
        </p>

        <Link
          href="/#tools"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 hover:bg-indigo-50"
        >
          Explore Free Tools <ArrowRight size={18} />
        </Link>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">

          <p>
            © {new Date().getFullYear()} ToolNest. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-indigo-600">Home</Link>
            <Link href="/about" className="hover:text-indigo-600">About</Link>
            <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-indigo-600">Privacy</Link>
          </div>

        </div>

      </footer>

      {/* Article Reader */}
      {currentArticle && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 px-4 py-8"
          onClick={() => setSelected(null)}
        >

          <div
            className="mx-auto max-w-3xl rounded-3xl bg-white p-7 shadow-2xl sm:p-12"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between">

              <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
                {currentArticle.category}
              </span>

              <button
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X size={21} />
              </button>

            </div>

            <h2 className="mt-7 text-3xl font-black leading-tight text-[#14213d] sm:text-4xl">
              {currentArticle.title}
            </h2>

            <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
              <CalendarDays size={16} />
              ToolNest Editorial Team
              <span>•</span>
              {currentArticle.time}
            </div>

            <p className="mt-7 text-lg leading-8 text-slate-600">
              {currentArticle.description}
            </p>

            <div className="mt-8 space-y-6">
              {currentArticle.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-slate-200 pt-7">
              <Link
                href="/#tools"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
              >
                Explore ToolNest Tools
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}
