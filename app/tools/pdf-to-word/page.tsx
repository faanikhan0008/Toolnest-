
"use client";

import { useState } from "react";
import Link from "next/link";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { Document, Packer, Paragraph, TextRun } from "docx";

export default function PDFToWordPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function convertPDF() {
    if (!file) {
      setMessage("Please select a PDF file first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("Converting PDF to Word...");

      const buffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(buffer),
        disableFontFace: true,
      }).promise;

      const paragraphs: Paragraph[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        const lines = content.items
          .filter((item: any) => "str" in item)
          .map((item: any) => item.str)
          .join(" ");

        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: lines || "No readable text on this page.",
                size: 24,
              }),
            ],
          })
        );
      }

      const doc = new Document({
        sections: [
          {
            children: paragraphs,
          },
        ],
      });

      const blob = await Packer.toBlob(doc);

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = file.name.replace(/\.pdf$/i, "") + ".docx";
      link.click();

      URL.revokeObjectURL(url);

      setMessage("PDF successfully converted to Word!");

    } catch (error) {
      console.error(error);
      setMessage("Conversion failed. Please try another PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/"
          className="font-semibold text-indigo-600"
        >
          ← Back to ToolNest
        </Link>

        <div className="mt-10 text-center">
          <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-700">
            FREE ONLINE PDF TOOL
          </span>

          <h1 className="mt-5 text-4xl font-black text-slate-900">
            PDF to Word Converter
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Convert your PDF documents into editable Word files
            quickly and easily.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border bg-white p-6 shadow-sm sm:p-10">

          <h2 className="text-xl font-bold text-slate-900">
            Upload Your PDF
          </h2>

          <label className="mt-6 flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50 p-6 text-center">

            <span className="text-5xl">📄</span>

            <span className="mt-4 font-bold text-indigo-700">
              Choose PDF File
            </span>

            <span className="mt-2 text-sm text-slate-500">
              Select a PDF from your device
            </span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => {
                setFile(e.target.files?.[0] || null);
                setMessage("");
              }}
            />

          </label>

          {file && (
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-bold">Selected File:</p>
              <p className="mt-1 break-all">{file.name}</p>
              <p className="mt-1 text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          <button
            onClick={convertPDF}
            disabled={!file || loading}
            className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Converting..." : "Convert PDF to Word"}
          </button>

          {message && (
            <p role="status" className="mt-5 text-center text-sm font-semibold text-indigo-700">
              {message}
            </p>
          )}

        </section>

        <section className="mt-8 rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            How to Use
          </h2>

          <ol className="mt-4 list-inside list-decimal space-y-3 text-sm text-slate-600">
            <li>Select your PDF file.</li>
            <li>Click Convert PDF to Word.</li>
            <li>Wait for the conversion.</li>
            <li>Download your Word document.</li>
          </ol>
        </section>

        <p className="mt-8 text-center text-sm text-slate-500">
          ToolNest PDF to Word — Free Online Converter.
        </p>

      </div>
    </main>
  );
}
