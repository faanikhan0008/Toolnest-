
"use client";

import { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { Document, Packer, Paragraph } from "docx";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export default function PdfToWordPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const convertPDF = async () => {
    if (!file) {
      setMessage("Please select a PDF file first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("Converting PDF...");

      const buffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(buffer),
      }).promise;

      let fullText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        const pageText = content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ");

        fullText += pageText + "\n\n";
      }

      if (!fullText.trim()) {
        throw new Error("No readable text found in this PDF.");
      }

      const paragraphs = fullText
        .split("\n")
        .map((line) => new Paragraph(line));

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

      setMessage("PDF converted successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof Error
          ? error.message
          : "Conversion failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl">
        <h1 className="mb-3 text-center text-3xl font-bold">
          PDF to Word Converter
        </h1>

        <p className="mb-8 text-center text-slate-400">
          Convert your PDF files into editable Word documents.
        </p>

        <label className="mb-4 block rounded-xl border-2 border-dashed border-slate-600 p-8 text-center">
          <span className="mb-3 block text-lg font-semibold">
            Select PDF File
          </span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setMessage("");
            }}
            className="w-full text-sm"
          />
        </label>

        {file && (
          <p className="mb-4 break-all text-center text-sm text-green-400">
            Selected: {file.name}
          </p>
        )}

        <button
          onClick={convertPDF}
          disabled={loading || !file}
          className="w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Converting..." : "Convert to Word"}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-blue-300">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
