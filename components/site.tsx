
"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Search, ShieldCheck, Zap, Globe2, Menu, X, Sun, Moon,
  FileText, ScanText, ImageDown, Eraser, Images, Sparkles, QrCode,
  WholeWord, FileImage, FileArchive, Maximize2, Files, Scissors,
  BriefcaseBusiness, FileOutput, CalendarDays, Percent, Braces, KeyRound,
  type LucideIcon
} from "lucide-react";
import { tools } from "@/lib/tools";

const iconMap: Record<string, LucideIcon> = {
  FileText, ScanText, ImageDown, Eraser, Images, Sparkles, QrCode, WholeWord,
  FileImage, FileArchive, Maximize2, Files, Scissors, BriefcaseBusiness,
  FileOutput, CalendarDays, Percent, Braces, KeyRound
};

const categories = [
  "All tools",
  "PDF Tools",
  "Image Tools",
  "AI Tools",
  "Text Tools",
  "Productivity"
];

export function Site() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All tools");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const filtered = useMemo(() => tools.filter(t => {
    const matchesCategory =
      category === "All tools" || t.category === category;
    const q = query.trim().toLowerCase();

    return matchesCategory &&
      (!q || `${t.name} ${t.description} ${t.category}`
        .toLowerCase().includes(q));
  }), [query, category]);

  return (
    <div className={dark ? "dark min-h-screen" : "min-h-screen"}>

      {/* HEADER */}
      <header className="site-header sticky top-0 z-50">
        <div className="container-wide flex h-[72px] items-center justify-between">

          <a href="/" className="flex items-center gap-2.5"
            aria-label="ToolNest home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Zap size={20} fill="currentColor" />
            </span>
            <span className="text-[21px] font-extrabold tracking-tight text-[#14213d]">
              tool<span className="text-indigo-600">nest</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex"
            aria-label="Main navigation">
            <a className="nav-link" href="#tools">All tools</a>
            <a className="nav-link" href="#categories">Categories</a>
            <a className="nav-link" href="#why-us">Why ToolNest</a>
            <a className="nav-link" href="#faq">FAQs</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              {dark ? <Sun size={18}/> : <Moon size={18}/>}
            </button>

            <a href="#tools"
              className="hidden rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 sm:inline-flex">
              Explore tools <ArrowRight size={16} className="ml-2"/>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 md:hidden">
              {mobileOpen ? <X/> : <Menu/>}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => {
                  setCategory(c);
                  setMobileOpen(false);
                  document.getElementById("tools")?.scrollIntoView();
                }}
                className="block w-full py-2 text-left text-sm font-semibold text-slate-600">
                {c}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero-grid relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl"/>
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl"/>

          <div className="container-wide relative grid min-h-[520px] items-center gap-12 py-16 md:grid-cols-[1.1fr_.9fr] md:py-24">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-xs font-bold uppercase tracking-[.12em] text-indigo-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500"/>
                Your everyday productivity toolkit
              </div>

              <h1 className="max-w-[680px] text-4xl font-black leading-[1.08] tracking-[-.04em] text-[#14213d] sm:text-5xl lg:text-[62px]">
                Free online tools to make your work
                <span className="text-indigo-600"> easier.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Convert files, work with images, create documents and get more done — all in one simple workspace.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#tools"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700">
                  Explore all tools <ArrowRight size={18} className="ml-2"/>
                </a>

                <a href="#categories"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-700 hover:border-indigo-200 hover:text-indigo-700">
                  Browse categories
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-500">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-emerald-600"/>
                  Privacy-conscious
                </span>
                <span className="flex items-center gap-2">
                  <Zap size={17} className="text-amber-500"/>
                  Simple and fast
                </span>
                <span className="flex items-center gap-2">
                  <Globe2 size={17} className="text-indigo-500"/>
                  Made for everyone
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[460px]">
              <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-indigo-100 via-white to-emerald-100 blur-xl"/>

              <div className="relative rounded-[26px] border border-white bg-white p-5 shadow-[0_28px_80px_rgba(43,54,97,.15)] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      ToolNest workspace
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#14213d]">
                      What would you like to do?
                    </p>
                  </div>
                  <span className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                    <Sparkles size={22}/>
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    ["PDF to Word","FileText","bg-rose-50 text-rose-600"],
                    ["Image Compressor","ImageDown","bg-sky-50 text-sky-600"],
                    ["Word Counter","WholeWord","bg-amber-50 text-amber-600"],
                    ["QR Generator","QrCode","bg-emerald-50 text-emerald-600"]
                  ].map(([name, icon, color]) => {
                    const Icon = iconMap[icon] || Zap;
                    return (
                      <div key={name} className="rounded-2xl border border-slate-100 p-4">
                        <span className={`mb-4 inline-grid h-10 w-10 place-items-center rounded-xl ${color}`}>
                          <Icon size={20}/>
                        </span>
                        <p className="text-sm font-bold text-slate-800">{name}</p>
                        <p className="mt-1 text-xs text-slate-400">Easy to use</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center text-xs font-semibold text-slate-500">
                  One workspace. Useful tools. Less busywork.
                </div>
              </div>

              <div className="absolute -bottom-5 -left-7 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-soft sm:block">
                <p className="text-xs font-semibold text-slate-400">Built for everyday work</p>
                <p className="mt-1 text-sm font-extrabold text-[#14213d]">Simple by design ✦</p>
              </div>
            </div>
          </div>
        </section>

        {/* TOOLS SECTION */}
        <section id="tools" className="container-wide py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600">
                The toolbox
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14213d] sm:text-4xl">
                Find the right tool, fast.
              </h2>
              <p className="mt-3 text-slate-500">
                A growing collection of tools for your everyday tasks.
              </p>
            </div>

            <div className="relative w-full sm:max-w-[320px]">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search 20+ tools..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
                aria-label="Search tools"
              />
            </div>
          </div>

          <div id="categories" className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  category === c
                    ? "bg-[#14213d] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
                }`}>
                {c}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map(tool => {
              const Icon = iconMap[tool.icon] || Zap;

              return (
                <a key={tool.slug} href={`/tools/${tool.slug}`}
                  className="tool-card group rounded-2xl border border-slate-200/80 bg-white p-5">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon size={21}/>
                    </span>
                    {tool.tag && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                        {tool.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-extrabold text-[#14213d]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 min-h-[42px] text-sm leading-5 text-slate-500">
                    {tool.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-400">
                    <span>{tool.category}</span>
                    <ArrowRight size={16} className="text-indigo-600 transition group-hover:translate-x-1"/>
                  </div>
                </a>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
              <p className="font-bold text-slate-700">No tools found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("All tools");
                }}
                className="mt-4 text-sm font-bold text-indigo-600">
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* WHY TOOLNEST */}
        <section id="why-us" className="border-y border-slate-100 bg-white py-16 sm:py-20">
          <div className="container-wide">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600">
                Why ToolNest
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14213d] sm:text-4xl">
                Useful tools. A better workflow.
              </h2>
              <p className="mt-4 leading-7 text-slate-500">
                We believe everyday digital tasks should feel straightforward, accessible and secure.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                [Zap,"Fast and focused","A clean experience designed to help you finish tasks without unnecessary steps.","text-amber-600 bg-amber-50"],
                [ShieldCheck,"Privacy in mind","Where possible, files are processed in your browser instead of being uploaded to a server.","text-emerald-600 bg-emerald-50"],
                [Globe2,"Made for everyone","A responsive experience for people working across devices and around the world.","text-indigo-600 bg-indigo-50"]
              ].map(([Icon,title,desc,cls]: any) => (
                <div key={title} className="text-center">
                  <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl ${cls}`}>
                    <Icon size={25}/>
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-[#14213d]">
                    {title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container-wide py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-center text-xs font-extrabold uppercase tracking-[.16em] text-indigo-600">
              FAQs
            </p>
            <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-[#14213d]">
              Frequently asked questions
            </h2>

            <div className="mt-9 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
              {[
                ["Are ToolNest tools free to use?","The platform is designed around useful free tools. Some advanced AI-powered features may have usage limits or require a paid service."],
                ["Do I need to install anything?","No installation is planned for browser-based tools. You can use supported tools directly from a modern web browser."],
                ["Are my uploaded files private?","Privacy depends on each tool's processing method. Tool pages will explain whether processing happens in your browser or on a secure server."],
                ["Can I use ToolNest on my phone?","Yes. The website is designed mobile-first and should work across modern desktop, tablet and mobile browsers."]
              ].map(([q,a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#14213d]">
                    {q}
                    <span className="text-xl text-indigo-600 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="container-wide pb-16">
          <div className="rounded-[28px] bg-[#172554] px-7 py-10 text-center text-white sm:px-12 sm:py-14">
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-indigo-200">
              Work smarter
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
              Your next task just got a little easier.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-indigo-100">
              Explore the toolbox and find a simple way to get things done.
            </p>
            <a href="#tools"
              className="mt-7 inline-flex items-center rounded-xl bg-white px-5 py-3 font-extrabold text-indigo-700 hover:bg-indigo-50">
              Explore tools <ArrowRight size={17} className="ml-2"/>
            </a>
          </div>
        </section>

      </main>

      {/* COMPLETE FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="container-wide grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          <div>
            <a href="/" className="flex items-center gap-2 text-xl font-black text-[#14213d]">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">
                <Zap size={17} fill="currentColor"/>
              </span>
              tool<span className="text-indigo-600">nest</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              A growing collection of practical online tools for everyday digital work.
            </p>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d]">Explore</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <a href="/#tools">All tools</a>
              <a href="/#categories">Categories</a>
              <a href="/#why-us">Why ToolNest</a>
              <a href="/#faq">FAQs</a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d]">Company</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
              <a href="/blog">Blog</a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-[#14213d]">Legal</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms">Terms &amp; Conditions</a>
              <a href="/cookies">Cookie Policy</a>
              <a href="/disclaimer">Disclaimer</a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-100 py-5">
          <div className="container-wide flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
            <span>© {new Date().getFullYear()} ToolNest. All rights reserved.</span>
            <span>Built to make everyday work easier.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
