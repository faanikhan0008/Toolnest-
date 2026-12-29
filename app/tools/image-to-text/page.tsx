
"use client";

import { useState } from "react";
import { createWorker } from "tesseract.js";

export default function ImageToText() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const handleConvert = async () => {
    if (!file) {
      setError("Please upload an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");
    setProgress(0);

    let worker: Awaited<ReturnType<typeof createWorker>> | null = null;

    try {
      worker = await createWorker("eng", 1, {
        logger: (message) => {
          if (message.status === "recognizing text") {
            setProgress(Math.round(message.progress * 100));
          }
        },
      });

      const { data } = await worker.recognize(file);
      setResult(data.text.trim());

      if (!data.text.trim()) {
        setError("No readable text found in this image.");
      }
    } catch (err) {
      console.error(err);
      setError("Text extraction failed. Please try another image.");
    } finally {
      if (worker) {
        await worker.terminate();
      }
      setLoading(false);
    }
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(result);
    } catch {
      setError("Unable to copy text. Please copy it manually.");
    }
  };

  const downloadText = () => {
    const blob = new Blob([result], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "extracted-text.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Image to Text Converter
          </h1>

          <p className="mt-3 text-slate-600">
            Extract text from images using free OCR technology.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <label className="mb-3 block font-semibold">
            Upload Your Image
          </label>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/bmp"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setResult("");
              setError("");
              setProgress(0);
            }}
            disabled={loading}
            className="block w-full rounded-xl border border-slate-300 p-3 text-sm"
          />

          {file && (
            <p className="mt-3 text-sm text-slate-600">
              Selected: {file.name}
            </p>
          )}

          <button
            onClick={handleConvert}
            disabled={!file || loading}
            className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Extracting Text..." : "Extract Text"}
          </button>

          {loading && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm">
                <span>Processing image...</span>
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

          {result && (
            <div className="mt-8">
              <h2 className="mb-3 text-xl font-bold">
                Extracted Text
              </h2>

              <textarea
                readOnly
                value={result}
                rows={10}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm"
              />

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={copyText}
                  className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
                >
                  Copy Text
                </button>

                <button
                  onClick={downloadText}
                  className="rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"
                >
                  Download TXT
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Free OCR tool powered by Tesseract.js.
          English text recognition is currently supported.
        </p>

      </div>
    </main>
  );
}
