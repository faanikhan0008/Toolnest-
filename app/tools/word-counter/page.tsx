
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function WordCounterPage() {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();

    const words = trimmed
      ? trimmed.split(/\s+/).filter(Boolean).length
      : 0;

    const sentences = trimmed
      ? (trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
          .filter(s => s.trim()).length
      : 0;

    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter(p => p.trim()).length
      : 0;

    return {
      words,
      characters: text.length,
      charactersNoSpaces: text.replace(/\s/g, "").length,
      sentences,
      paragraphs,
      readingTime: Math.ceil(words / 200),
    };
  }, [text]);

  async function copyText() {
    if (!text) {
      setMessage("There is no text to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setMessage("Text copied successfully!");
    } catch {
      setMessage("Copy failed. Please select and copy the text.");
    }
  }

  function clearText() {
    setText("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          ← Back to ToolNest
        </Link>

        <div className="mt-8 text-center">
          <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
            Free Online Text Tool
          </span>

          <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Word Counter
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Count words, characters, sentences and paragraphs instantly.
            Free, simple and easy to use.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Enter Your Text
            </h2>

            <span className="text-sm text-slate-500">
              Live counting enabled
            </span>
          </div>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setMessage("");
            }}
            placeholder="Start typing or paste your text here..."
            className="mt-5 min-h-[250px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-7 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            aria-label="Enter text to count"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={copyText}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              Copy Text
            </button>

            <button
              onClick={clearText}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
            >
              Clear Text
            </button>
          </div>

          {message && (
            <p role="status" className="mt-3 text-sm font-semibold text-indigo-600">
              {message}
            </p>
          )}
        </section>

        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">

          {[
            ["Words", stats.words],
            ["Characters", stats.characters],
            ["Characters (No Spaces)", stats.charactersNoSpaces],
            ["Sentences", stats.sentences],
            ["Paragraphs", stats.paragraphs],
            ["Reading Time", `${stats.readingTime} min`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-slate-500">
                {label}
              </p>

              <p className="mt-3 break-words text-2xl font-black text-indigo-600 sm:text-3xl">
                {value}
              </p>
            </div>
          ))}

        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            How to Use Word Counter
          </h2>

          <ol className="mt-4 list-inside list-decimal space-y-3 text-sm leading-6 text-slate-600">
            <li>Type or paste your text into the text box.</li>
            <li>See word and character counts update automatically.</li>
            <li>Check sentences, paragraphs and estimated reading time.</li>
            <li>Use Copy Text to copy your text.</li>
            <li>Press Clear Text to start again.</li>
          </ol>
        </section>

        <p className="mt-8 text-center text-sm text-slate-500">
          ToolNest Word Counter — Free online text analysis tool.
        </p>

      </div>
    </main>
  );
}
