
"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileText,
  Upload,
  Download,
  X,
  ArrowUp,
  ArrowDown,
  Merge,
} from "lucide-react";

export default function PDFMergerPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [merging, setMerging] = useState(false);
  const [message, setMessage] = useState("");

  function addFiles(selected: FileList | null) {
    if (!selected) return;

    const pdfFiles = Array.from(selected).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    );

    setFiles((previous) => [...previous, ...pdfFiles]);
    setMessage("");
  }

  function removeFile(index: number) {
    setFiles((previous) => previous.filter((_, i) => i !== index));
  }

  function moveFile(index: number, direction: number) {
    const newFiles = [...files];
    const target = index + direction;

    if (target < 0 || target >= newFiles.length) return;

    [newFiles[index], newFiles[target]] = [
      newFiles[target],
      newFiles[index],
    ];

    setFiles(newFiles);
  }

  async function mergePDFs() {
    if (files.length < 2) {
      setMessage("Please upload at least 2 PDF files.");
      return;
    }

    try {
      setMerging(true);
      setMessage("");

      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);
        const pages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        pages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedBytes = await mergedPdf.save();

const pdfBuffer = new ArrayBuffer(mergedBytes.byteLength);
new Uint8Array(pdfBuffer).set(mergedBytes);

const blob = new Blob([pdfBuffer], {
  type: "application/pdf",
});

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "toolnest-merged.pdf";
      link.click();

      URL.revokeObjectURL(url);
      setMessage("PDF files merged successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        "Unable to merge these PDFs. Please check that all files are valid and not password-protected."
      );
    } finally {
      setMerging(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <Merge size={28} />
          </div>

          <h1 className="text-3xl font-bold">
            PDF Merger
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Combine multiple PDF files into one PDF document for free.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">

          <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 px-4 text-center hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/30">
            <Upload size={36} className="mb-3 text-blue-600" />

            <span className="font-semibold">
              Click to upload PDF files
            </span>

            <span className="mt-2 text-sm text-slate-500">
              Select two or more PDF documents
            </span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </label>

          {files.length > 0 && (
            <div className="mt-6">

              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">
                  Selected PDF Files
                </h2>

                <span className="text-sm text-slate-500">
                  {files.length} files
                </span>
              </div>

              <div className="space-y-3">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"
                  >
                    <FileText
                      size={25}
                      className="shrink-0 text-red-500"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {file.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveFile(index, -1)}
                        disabled={index === 0 || merging}
                        className="rounded-lg p-2 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                        title="Move up"
                      >
                        <ArrowUp size={17} />
                      </button>

                      <button
                        onClick={() => moveFile(index, 1)}
                        disabled={index === files.length - 1 || merging}
                        className="rounded-lg p-2 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                        title="Move down"
                      >
                        <ArrowDown size={17} />
                      </button>

                      <button
                        onClick={() => removeFile(index)}
                        disabled={merging}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-30 dark:hover:bg-red-950"
                        title="Remove file"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={mergePDFs}
                disabled={merging || files.length < 2}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {merging ? (
                  "Merging PDFs..."
                ) : (
                  <>
                    <Download size={19} />
                    Merge & Download PDF
                  </>
                )}
              </button>

            </div>
          )}

          {message && (
            <p className="mt-5 rounded-lg bg-blue-50 p-3 text-center text-sm text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
              {message}
            </p>
          )}
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Your PDF files are processed directly in your browser.
        </p>

      </div>
    </main>
  );
}
