"use client";

import { useRef, useState } from "react";
import { Download, FileText, Upload } from "lucide-react";

export default function PDFCompressor() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [originalSize, setOriginalSize] = useState(0);

  const uploadFile = (selected?: File) => {
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }

    setFile(selected);
    setOriginalSize(selected.size);
    setResult(null);
    setProgress("");
  };

  const compressPDF = async () => {
    if (!file) return;

    setLoading(true);
    setResult(null);
    setProgress("Preparing PDF...");

    try {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

      pdfjs.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";

      const { PDFDocument } = await import("pdf-lib");

      const buffer = await file.arrayBuffer();

      const pdf = await pdfjs.getDocument({
        data: new Uint8Array(buffer),
      }).promise;

      const newPdf = await PDFDocument.create();

      const settings = {
        low: { scale: 1, quality: 0.45 },
        medium: { scale: 1.3, quality: 0.65 },
        high: { scale: 1.7, quality: 0.82 },
      };

      const selected = settings[quality as keyof typeof settings];

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        setProgress(`Compressing page ${pageNumber} of ${pdf.numPages}...`);

        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: selected.scale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) throw new Error("Canvas is not supported.");

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({
          canvasContext: context,
          viewport,
          canvas,
        }).promise;

        const imageData = canvas.toDataURL("image/jpeg", selected.quality);
        const imageBytes = await fetch(imageData).then((res) =>
          res.arrayBuffer()
        );

        const jpg = await newPdf.embedJpg(imageBytes);

        const newPage = newPdf.addPage([
          viewport.width / selected.scale,
          viewport.height / selected.scale,
        ]);

        newPage.drawImage(jpg, {
          x: 0,
          y: 0,
          width: newPage.getWidth(),
          height: newPage.getHeight(),
        });

        canvas.width = 0;
        canvas.height = 0;
      }

      setProgress("Finalizing compressed PDF...");

      const compressed = await newPdf.save({
        useObjectStreams: true,
      });

      setResult(compressed);
      setProgress("Compression completed!");
    } catch (error) {
      console.error(error);
      alert("PDF compression failed. Please try another PDF file.");
      setProgress("");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!result) return;

    const blob = new Blob([new Uint8Array(result)], {
      type: "application/pdf",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "toolnest-compressed.pdf";
    link.click();

    URL.revokeObjectURL(url);
  };

  const formatSize = (bytes: number) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setProgress("");
    setOriginalSize(0);

    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30">
            <FileText size={34} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            PDF Compressor
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Reduce PDF file size quickly with our free online tool.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {!file ? (
            <div
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 p-10 text-center hover:border-blue-500 dark:border-gray-700"
            >
              <Upload className="mx-auto mb-4 text-blue-600" size={40} />
              <p className="font-semibold text-gray-800 dark:text-white">
                Click to upload PDF
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Select a PDF file from your device
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <FileText className="text-red-500" size={35} />
                <div className="min-w-0 flex-1">
                  <p className="break-all font-semibold text-gray-800 dark:text-white">
                    {file.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Original size: {formatSize(originalSize)}
                  </p>
                </div>
              </div>

              <label className="mb-2 mt-6 block font-semibold text-gray-800 dark:text-white">
                Compression Quality
              </label>

              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              >
                <option value="low">High Compression - Smaller File</option>
                <option value="medium">Recommended - Balanced Quality</option>
                <option value="high">High Quality - Larger File</option>
              </select>

              <button
                onClick={compressPDF}
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Please wait..." : "Compress PDF"}
              </button>

              {progress && (
                <p className="mt-4 text-center text-sm text-blue-600">
                  {progress}
                </p>
              )}

              {result && (
                <div className="mt-5 rounded-xl bg-green-50 p-4 text-center dark:bg-green-900/20">
                  <p className="font-semibold text-green-700 dark:text-green-400">
                    PDF compression completed!
                  </p>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    New size: {formatSize(result.length)}
                  </p>

                  <button
                    onClick={downloadPDF}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                  >
                    <Download size={19} />
                    Download Compressed PDF
                  </button>
                </div>
              )}

              <button
                onClick={reset}
                disabled={loading}
                className="mt-4 w-full rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                Remove PDF
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => uploadFile(e.target.files?.[0])}
          />
        </div>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Your PDF is processed in your browser. No account required.
        </p>
      </div>
    </main>
  );
}
