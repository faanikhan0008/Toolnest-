
"use client";

import { useEffect, useState } from "react";
import { removeBackground } from "@imgly/background-removal";

export default function BackgroundRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (result) URL.revokeObjectURL(result);
    };
  }, [preview, result]);

  const handleFile = (selected?: File) => {
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (selected.size > 15 * 1024 * 1024) {
      setError("Maximum image size is 15 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult("");
    setProgress(0);
    setError("");
  };

  const processImage = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setProgress(0);

    try {
      const blob = await removeBackground(file, {
        progress: (key, current, total) => {
          if (total > 0) {
            setProgress(Math.round((current / total) * 100));
          }
        },
      });

      setResult(URL.createObjectURL(blob));
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Background removal failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!result) return;

    const link = document.createElement("a");
    link.href = result;
    link.download = "toolnest-background-removed.png";
    link.click();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Background Remover
          </h1>
          <p className="mt-3 text-slate-600">
            Remove image backgrounds online for free.
          </p>
        </header>

        <section className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <label className="mb-3 block font-semibold">
            Upload Your Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFile(e.target.files?.[0])}
            disabled={loading}
            className="w-full rounded-xl border p-3"
          />

          {preview && (
            <div className="mt-6">
              <h2 className="mb-2 font-semibold">Original Image</h2>
              <img
                src={preview}
                alt="Original"
                className="max-h-80 w-full rounded-xl border object-contain"
              />
            </div>
          )}

          {file && !result && (
            <button
              onClick={processImage}
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading ? "Removing Background..." : "Remove Background"}
            </button>
          )}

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
              <p className="mt-2 text-xs text-slate-500">
                First processing may take longer while the AI model downloads.
              </p>
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-8 border-t pt-6">
              <h2 className="mb-3 text-xl font-bold">
                Background Removed
              </h2>

              <div className="rounded-xl border bg-[url('/checkerboard.png')] bg-repeat p-3">
                <img
                  src={result}
                  alt="Background removed result"
                  className="mx-auto max-h-80 w-full object-contain"
                />
              </div>

              <button
                onClick={downloadImage}
                className="mt-5 w-full rounded-xl bg-green-600 px-6 py-3 font-semibold text-white"
              >
                Download Transparent PNG
              </button>

              <button
                onClick={() => {
                  setResult("");
                  setProgress(0);
                }}
                className="mt-3 w-full rounded-xl border px-6 py-3 font-semibold"
              >
                Try Another Image
              </button>
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-slate-500">
          Images are processed in your browser. No image upload to our server.
        </p>
      </div>
    </main>
  );
}
