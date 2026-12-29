"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileText,
  Upload,
  Download,
  Scissors,
  AlertCircle,
} from "lucide-react";

export default function PDFSplitterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [startPage, setStartPage] = useState("1");
  const [endPage, setEndPage] = useState("1");
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function handleFile(selected: File | undefined) {
    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(true);
      setMessage("Please select a valid PDF file.");
      return;
    }

    try {
      setMessage("Reading PDF...");
      setError(false);

      const bytes = await selected.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const count = pdf.getPageCount();

      if (count < 1) {
        throw new Error("PDF has no pages.");
      }

      setFile(selected);
      setTotalPages(count);
      setStartPage("1");
      setEndPage(String(count));
      setMessage(`PDF loaded successfully! ${count} pages found.`);
    } catch {
      setError(true);
      setMessage("Unable to read this PDF. It may be damaged or password-protected.");
      setFile(null);
      setTotalPages(0);
    }
  }

  async function splitPDF() {
    if (!file) return;

    const start = Number(startPage);
    const end = Number(endPage);

    if (
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < 1 ||
      end > totalPages ||
      start > end
    ) {
      setError(true);
      setMessage(`Enter a valid range between 1 and ${totalPages}.`);
      return;
    }

    try {
      setProcessing(true);
      setMessage("");
      setError(false);

      const bytes = await file.arrayBuffer();
      const originalPdf = await PDFDocument.load(bytes);
      const newPdf = await PDFDocument.create();

      const pageIndexes = Array.from(
        { length: end - start + 1 },
        (_, index) => start - 1 + index
      );

      const copiedPages = await newPdf.copyPages(
        originalPdf,
        pageIndexes
      );

      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();

      const pdfBuffer = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(pdfBuffer).set(pdfBytes);

      const blob = new Blob([pdfBuffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `toolnest-pages-${start}-to-${end}.pdf`;
      link.click();

      URL.revokeObjectURL(url);

      setMessage("PDF pages extracted successfully!");
      setError(false);
    } catch (err) {
      console.error(err);
      setError(true);
      setMessage("Something went wrong while splitting the PDF.");
    } finally {
      setProcessing(false);
    }
  }

  function removeFile() {
    setFile(null);
    setTotalPages(0);
    setStartPage("1");
    setEndPage("1");
    setMessage("");
    setError(false);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <Scissors size={28} />
          </div>

          <h1 className="text-3xl font-bold">PDF Splitter</h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Extract specific pages from your PDF document for free.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">

          {!file ? (
            <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 px-4 text-center hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/30">
              <Upload size={36} className="mb-3 text-blue-600" />

              <span className="font-semibold">
                Click to upload PDF
              </span>

              <span className="mt-2 text-sm text-slate-500">
                Select a PDF document from your device
              </span>

              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          ) : (
            <div className="space-y-6">

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <FileText size={30} className="shrink-0 text-red-500" />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {file.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {totalPages} pages · {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

                <button
                  onClick={removeFile}
                  disabled={processing}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950"
                  title="Remove PDF"
                >
                  <XIcon />
                </button>
              </div>

              <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-950/30 dark:text-blue-300">
                Select the page range you want to extract from your PDF.
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium">
                  Starting page
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={startPage}
                    onChange={(e) => setStartPage(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>

                <label className="text-sm font-medium">
                  Ending page
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={endPage}
                    onChange={(e) => setEndPage(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>
              </div>

              <p className="text-sm text-slate-500">
                Total pages available: {totalPages}
              </p>

              <button
                onClick={splitPDF}
                disabled={processing}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={19} />
                {processing ? "Processing PDF..." : "Extract & Download Pages"}
              </button>

            </div>
          )}

          {message && (
            <div className={`mt-5 flex items-start gap-2 rounded-lg p-3 text-sm ${
              error
                ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
                : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
            }`}>
              {error && <AlertCircle size={18} className="shrink-0" />}
              <p>{message}</p>
            </div>
          )}

        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Your PDF is processed directly in your browser.
        </p>

      </div>
    </main>
  );
}

function XIcon() {
  return <span className="text-lg font-bold">×</span>;
}
