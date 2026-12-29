"use client";

import { useEffect, useState } from "react";

type ConvertedPage = {
  page: number;
  url: string;
};

export default function PdfToJpg() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<ConvertedPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      pages.forEach((page) => URL.revokeObjectURL(page.url));
    };
  }, [pages]);

  const handleFile = (selected?: File) => {
    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selected.size > 25 * 1024 * 1024) {
      setError("Maximum PDF size is 25 MB.");
      return;
    }

    pages.forEach((page) => URL.revokeObjectURL(page.url));
    setPages([]);
    setFile(selected);
    setProgress(0);
    setError("");
  };

  const convertPdf = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setProgress(0);

    const generatedUrls: string[] = [];

    try {
      const pdfjs = await import("pdfjs-dist");

      pdfjs.GlobalWorkerOptions.workerSrc =
        "https://unpkg.com/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";

      const data = await file.arrayBuffer();

      const pdf = await pdfjs.getDocument({
        data: new Uint8Array(data),
      }).promise;

      if (pdf.numPages > 30) {
        throw new Error("Maximum 30 PDF pages are supported at a time.");
      }

      const converted: ConvertedPage[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas is not supported by your browser.");
        }

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        await page.render({
          canvasContext: context,
          viewport,
        }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (result) => {
              if (result) resolve(result);
              else reject(new Error("JPG conversion failed."));
            },
            "image/jpeg",
            0.90
          );
        });

        const url = URL.createObjectURL(blob);
        generatedUrls.push(url);

        converted.push({
          page: i,
          url,
        });

        setProgress(Math.round((i / pdf.numPages) * 100));

        canvas.width = 0;
        canvas.height = 0;
      }

      setPages(converted);
    } catch (err) {
      generatedUrls.forEach((url) => URL.revokeObjectURL(url));

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while converting the PDF."
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadPage = (page: ConvertedPage) => {
    const link = document.createElement("a");
    link.href = page.url;
    link.download = `pdf-page-${page.page}.jpg`;
    link.click();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            PDF to JPG Converter
          </h1>
          <p className="mt-3 text-slate-600">
            Convert PDF pages into high-quality JPG images online for free.
          </p>
        </header>

        <section className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <label className="mb-3 block font-semibold">
            Select PDF File
          </label>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => handleFile(e.target.files?.[0])}
            disabled={loading}
            className="w-full rounded-xl border p-3"
          />

          {file && (
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="font-semibold break-all">{file.name}</p>
              <p className="mt-1 text-sm text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <button
                onClick={convertPdf}
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? "Converting PDF..." : "Convert PDF to JPG"}
              </button>
            </div>
          )}

          {loading && (
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm">
                <span>Conversion progress</span>
                <span>{progress}%</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {pages.length > 0 && (
            <div className="mt-8 border-t pt-6">
              <h2 className="mb-5 text-xl font-bold">
                Converted JPG Images ({pages.length})
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                {pages.map((page) => (
                  <div
                    key={page.page}
                    className="rounded-xl border p-3"
                  >
                    <img
                      src={page.url}
                      alt={`PDF page ${page.page}`}
                      className="max-h-80 w-full rounded-lg object-contain"
                    />

                    <p className="mt-3 font-semibold">
                      Page {page.page}
                    </p>

                    <button
                      onClick={() => downloadPage(page)}
                      className="mt-3 w-full rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
                    >
                      Download JPG
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your PDF is processed in your browser. Files are not uploaded
          to our server.
        </p>
      </div>
    </main>
  );
}
