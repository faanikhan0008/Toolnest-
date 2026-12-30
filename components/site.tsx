
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, Search, ShieldCheck, Zap, Globe2, Menu, X, Sun, Moon,
  FileText, ScanText, ImageDown, Eraser, Images, Sparkles, QrCode,
  WholeWord, FileImage, FileArchive, Maximize2, Files, Scissors,
  BriefcaseBusiness, FileOutput, CalendarDays, Percent, Braces, KeyRound,
  type LucideIcon
} from "lucide-react";
import { tools } from "@/lib/tools";

const iconMap: Record<string, LucideIcon> = {
  FileText, ScanText, ImageDown, Eraser, Images, Sparkles, QrCode,
  WholeWord, FileImage, FileArchive, Maximize2, Files, Scissors,
  BriefcaseBusiness, FileOutput, CalendarDays, Percent, Braces, KeyRound
};

const categories = [
  "All tools",
  "PDF Tools",
  "Image Tools",
  "AI Tools",
  "Text Tools",
  "Productivity"
];

const previewTools = [
  { name: "PDF to Word", icon: FileText, color: "bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-300" },
  { name: "Image Compressor", icon: ImageDown, color: "bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-300" },
  { name: "Word Counter", icon: WholeWord, color: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300" },
  { name: "QR Generator", icon: QrCode, color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300" }
];

const features = [
  {
    icon: Zap,
    title: "Fast and simple",
    description: "A clean experience designed to help you finish everyday tasks with fewer steps.",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300"
  },
  {
    icon: ShieldCheck,
    title: "Privacy in mind",
    description: "Each tool explains its processing method so you can understand how your files are handled.",
    color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300"
  },
  {
    icon: Globe2,
    title: "Made for everyone",
    description: "Use helpful online tools across modern mobile, tablet and desktop browsers.",
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"
  }
];

const faqs = [
  {
    question: "Are ToolNest Free tools free to use?",
    answer: "ToolNest Free offers a collection of free online tools. Some third-party or advanced services may have their own usage limits."
  },
  {
    question: "Do I need to install anything?",
    answer: "Most tools can be used directly in your web browser without installing additional software."
  },
  {
    question: "Are my uploaded files private?",
    answer: "Privacy depends on the processing method used by each tool. Please check the individual tool page for details about how files are handled."
  },
  {
    question: "Can I use ToolNest Free on my phone?",
    answer: "Yes. The website is designed to work on modern mobile phones, tablets and desktop browsers."
  }
];

export function Site() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All tools");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // Load and save the visitor's preferred theme.
  useEffect(() => {
    const savedTheme = localStorage.getItem("toolnest-theme");
    if (savedTheme === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("toolnest-theme", dark ? "dark" : "light");
  }, [dark]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesCategory =
        category === "All tools" || tool.category === category;

      const matchesSearch =
        !search ||
        `${tool.name} ${tool.description} ${tool.category}`
          .toLowerCase()
          .includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [query, category]);

  return (
    <div className={`${dark ? "dark" : ""} min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d19] dark:text-slate-100`}>

      {/* HEADER */}
      <header className="site-header sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0c1222]/90">
        <div className="container-wide flex h-[72px] items-center justify-between gap-3">

          <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="ToolNest Free home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/25">
              <Zap size={21} fill="currentColor" />
            </span>
            <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white sm:text-xl">
              ToolNest <span className="text-indigo-600 dark:text-violet-400">Free</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <a className="nav-link" href="#tools">All tools</a>
            <a className="nav-link" href="#categories">Categories</a>
            <a className="nav-link" href="#why-us">Why us</a>
            <a className="nav-link" href="#faq">FAQs</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((value) => !value)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <a
              href="#tools"
              className="hidden items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:inline-flex"
            >
              Explore tools <ArrowRight size={16} className="ml-2" />
            </a>

            <button
              onClick={() => setMobileOpen((value) => !value)}
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-white md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#101729] md:hidden">
            {[
              ["All tools", "#tools"],
              ["Categories", "#categories"],
              ["Why us", "#why-us"],
              ["FAQs", "#faq"]
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>

        {/* HERO */}
        <section className="hero-grid relative overflow-hidden bg-gradient-to-br from-white via-indigo-50/60 to-violet-50/70 dark:from-[#090d19] dark:via-[#11162b] dark:to-[#17132d]">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl dark:bg-indigo-600/15" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-600/10" />

          <div className="container-wide relative grid min-h-[520px] items-center gap-12 py-16 md:grid-cols-[1.1fr_.9fr] md:py-24">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold uppercase tracking-[.12em] text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Free tools for everyday work
              </div>

              <h1 className="max-w-[680px] text-4xl font-black leading-[1.08] tracking-[-.04em] text-[#14213d] dark:text-white sm:text-5xl lg:text-[62px]">
                Make everyday work
                <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
                  easier with free tools.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                Convert files, edit images, create documents and get more done — all in one simple online workspace.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#tools"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                >
                  Explore all tools <ArrowRight size={18} className="ml-2" />
                </a>

                <a
                  href="#categories"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
                >
                  Browse categories
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-emerald-600" />
                  Privacy in mind
                </span>
                <span className="flex items-center gap-2">
                  <Zap size={17} className="text-amber-500" />
                  Simple and fast
                </span>
                <span className="flex items-center gap-2">
                  <Globe2 size={17} className="text-indigo-500" />
                  Made for everyone
                </span>
              </div>
            </div>

            {/* WORKSPACE PREVIEW */}
            <div className="relative mx-auto w-full max-w-[460px]">
              <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-indigo-300/40 via-white/50 to-emerald-200/40 blur-2xl dark:from-indigo-600/20 dark:via-violet-900/20 dark:to-emerald-700/10" />

              <div className="relative rounded-[26px] border border-white/80 bg-white p-5 shadow-[0_28px_80px_rgba(43,54,97,.15)] dark:border-slate-700 dark:bg-[#151d31] dark:shadow-black/30 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-700">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      ToolNest Free workspace
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#14213d] dark:text-white">
                      What would you like to do?
                    </p>
                  </div>
                  <span className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                    <Sparkles size={22} />
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {previewTools.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href="#tools"
                        className="rounded-2xl border border-slate-100 p-4 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md dark:border-slate-700 dark:hover:border-indigo-700"
                      >
                        <span className={`mb-4 inline-grid h-10 w-10 place-items-center rounded-xl ${item.color}`}>
                          <Icon size={20} />
                        </span>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-400">Easy to use</p>
                      </a>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  One workspace. Useful tools. Less busywork.
                </div>
              </div>

              <div className="absolute -bottom-5 -left-7 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-[#151d31] sm:block">
                <p className="text-xs font-semibold text-slate-400">Built for everyday work</p>
                <p className="mt-1 text-sm font-extrabold text-[#14213d] dark:text-white">Simple by design ✦</p>
              </div>
            </div>
          </div>
        </section>

        {/* TOOLS */}
        <section id="tools" className="container-wide py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600 dark:text-indigo-400">
                The toolbox
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14213d] dark:text-white sm:text-4xl">
                Find the right tool, fast.
              </h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Helpful tools for your everyday digital tasks.
              </p>
            </div>

            <div className="relative w-full sm:max-w-[320px]">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tools..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 dark:border-slate-700 dark:bg-[#111a2c] dark:text-white dark:focus:border-indigo-500 dark:focus:ring-indigo-950"
                aria-label="Search tools"
              />
            </div>
          </div>

          <div id="categories" className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  category === item
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-600 dark:hover:text-indigo-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((tool) => {
              const Icon = iconMap[tool.icon] || Zap;

              return (
                <a
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="tool-card group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5 dark:border-slate-700 dark:bg-[#111a2c] dark:hover:border-indigo-700 dark:hover:shadow-black/20"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950 dark:text-indigo-300">
                      <Icon size={21} />
                    </span>
                    {tool.tag && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {tool.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-extrabold text-[#14213d] dark:text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-2 min-h-[42px] text-sm leading-5 text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-400 dark:border-slate-700">
                    <span>{tool.category}</span>
                    <ArrowRight size={16} className="text-indigo-600 transition group-hover:translate-x-1 dark:text-indigo-400" />
                  </div>
                </a>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center dark:border-slate-700 dark:bg-[#111a2c]">
              <Search className="mx-auto text-slate-400" size={28} />
              <p className="mt-3 font-bold text-slate-700 dark:text-white">No tools found</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("All tools");
                }}
                className="mt-4 text-sm font-bold text-indigo-600 dark:text-indigo-400"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* WHY US */}
        <section id="why-us" className="border-y border-slate-100 bg-slate-50/80 py-16 dark:border-slate-800 dark:bg-[#0e1526] sm:py-20">
          <div className="container-wide">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600 dark:text-indigo-400">
                Why ToolNest Free
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14213d] dark:text-white sm:text-4xl">
                Useful tools. A better workflow.
              </h2>
              <p className="mt-4 leading-7 text-slate-500 dark:text-slate-400">
                We want everyday digital tasks to feel straightforward and accessible.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-2xl border border-slate-200/70 bg-white p-7 text-center shadow-sm dark:border-slate-700 dark:bg-[#151d31]">
                    <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl ${feature.color}`}>
                      <Icon size={25} />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-[#14213d] dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container-wide py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-center text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600 dark:text-indigo-400">
              FAQs
            </p>
            <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-[#14213d] dark:text-white">
              Frequently asked questions
            </h2>

            <div className="mt-9 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 dark:divide-slate-700 dark:border-slate-700 dark:bg-[#111a2c]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#14213d] dark:text-white">
                    {faq.question}
                    <span className="text-xl text-indigo-600 transition group-open:rotate-45 dark:text-indigo-400">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="container-wide pb-16">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-700 via-indigo-800 to-violet-900 px-7 py-10 text-center text-white shadow-xl shadow-indigo-950/15 sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-violet-400/20 blur-2xl" />
            <div className="relative">
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-200">
                Work smarter
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
                Your next task just got a little easier.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-indigo-100">
                Explore the toolbox and find a simple way to get things done.
              </p>
              <a
                href="#tools"
                className="mt-7 inline-flex items-center rounded-xl bg-white px-5 py-3 font-extrabold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-50"
              >
                Explore tools <ArrowRight size={17} className="ml-2" />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1222]">
        <div className="container-wide grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          <div>
            <a href="/" className="flex items-center gap-2 text-xl font-black text-[#14213d] dark:text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
                <Zap size={18} fill="currentColor" />
              </span>
              ToolNest <span className="text-indigo-600 dark:text-violet-400">Free</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
              A growing collection of practical free online tools for everyday digital work.
            </p>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d] dark:text-white">Explore</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500 dark:text-slate-400">
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/#tools">All tools</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/#categories">Categories</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/#why-us">Why us</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/#faq">FAQs</a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d] dark:text-white">Company</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500 dark:text-slate-400">
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/about">About Us</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/contact">Contact</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/blog">Blog</a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d] dark:text-white">Legal</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500 dark:text-slate-400">
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/privacy-policy">Privacy Policy</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/terms">Terms &amp; Conditions</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/cookies">Cookie Policy</a>
              <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="/disclaimer">Disclaimer</a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800">
          <div className="container-wide flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
            <p>© {new Date().getFullYear()} ToolNest Free. All rights reserved.</p>
            <p>Free online tools for everyone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
