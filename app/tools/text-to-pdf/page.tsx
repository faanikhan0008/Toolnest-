"use client";

import { useState } from "react";
import { FileText, Download, Trash2 } from "lucide-react";

export default function TextToPDFPage() {
  const [title, setTitle] = useState("My Document");
  const [content, setContent] = useState("");
  const [fontSize, setFontSize] = useState("12");
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");

  function downloadPDF() {
    if (!content.trim()) {
      setMessage("Please enter some text before creating your PDF.");
      return;
    }

    setProcessing(true);
    setMessage("");

    try {
      const printWindow = window.open("", "_blank");

      if (!printWindow) {
        setMessage("Please allow pop-ups in your browser and try again.");
        setProcessing(false);
        return;
      }

      const safeTitle = title.trim() || "My Document";

      const escapedTitle = safeTitle.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };
        return entities[char];
      });

      const escapedContent = content.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };
        return entities[char];
      });

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${escapedTitle}</title>
            <meta charset="UTF-8">
            <style>
              @page {
                size: A4;
                margin: 20mm;
              }

              body {
                font-family: Arial, sans-serif;
                color: #222;
                line-height: 1.7;
                font-size: ${Number(fontSize)}pt;
                overflow-wrap: anywhere;
              }

              h1 {
                font-size: 22pt;
                margin-bottom: 25px;
                border-bottom: 2px solid #2563eb;
                padding-bottom: 12px;
              }

              .content {
                white-space: pre-wrap;
              }
            </style>
          </head>
          <body>
            <h1>${escapedTitle}</h1>
            <div class="content">${escapedContent}</div>
            <script>
              window.onload = function() {
                window.focus();
                window.print();
              };
            <\/script>
          </body>
        </html>
      `);

      printWindow.document.close();
      setMessage("Print window opened. Select Save as PDF to download.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to create PDF. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  function clearText() {
    setContent("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <FileText size={28} />
          </div>

          <h1 className="text-3xl font-bold">Text to PDF Converter</h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Convert your text into a downloadable PDF document for free.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">

          <label className="mb-5 block text-sm font-medium">
            Document Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter document title"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <div className="mb-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Font Size
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="10">Small (10 pt)</option>
                <option value="12">Normal (12 pt)</option>
                <option value="14">Medium (14 pt)</option>
                <option value="16">Large (16 pt)</option>
                <option value="18">Extra Large (18 pt)</option>
              </select>
            </label>

            <div className="flex items-end">
              <button
                onClick={clearText}
                disabled={!content}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40 dark:border-red-900 dark:hover:bg-red-950"
              >
                <Trash2 size={17} />
                Clear Text
              </button>
            </div>
          </div>

          <label className="block text-sm font-medium">
            Enter Your Text
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={14}
              placeholder="Type or paste your text here..."
              className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-white p-4 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>{content.length} characters</span>
            <span>{content.trim() ? content.trim().split(/\s+/).length : 0} words</span>
          </div>

          <button
            onClick={downloadPDF}
            disabled={processing || !content.trim()}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={19} />
            {processing ? "Preparing PDF..." : "Convert & Download PDF"}
          </button>

          {message && (
            <p className="mt-4 rounded-lg bg-blue-50 p-3 text-center text-sm text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
              {message}
            </p>
          )}
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Your text is processed locally in your browser.
        </p>
      </div>
    </main>
  );
}
