
"use client";

import { useEffect, useState } from "react";

export default function AIImageEnhancer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (selected?: File) => {
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      setError("Maximum image size is 10 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setEnhanced("");
    setError("");
  };

  const enhanceImage = async () => {
    if (!file || !preview) return;

    setLoading(true);
    setError("");
    setEnhanced("");

    try {
      const [{ default: Upscaler }, { default: model }] =
        await Promise.all([
          import("upscaler"),
          import("@upscalerjs/esrgan-slim/2x"),
        ]);

      const upscaler = new Upscaler({ model });

      const result = await upscaler.upscale(preview);

      if (typeof result !== "string") {
        throw new Error("Could not generate enhanced image.");
      }

      setEnhanced(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Image enhancement failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!enhanced) return;

    const link = document.createElement("a");
    link.href = enhanced;
    link.download = "toolnest-ai-enhanced.png";
    link.click();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Image Enhancer
          </h1>
          <p className="mt-3 text-slate-600">
            Improve image resolution with AI-powered 2x upscaling.
          </p>
        </header>

        <section className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <label className="mb-3 block font-semibold">
            Upload Your Image
          </label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFile(e.target.files?.[0])}
            disabled={loading}
            className="w-full rounded-xl border p-3"
          />

          {file && (
            <p className="mt-3 break-all text-sm text-slate-600">
              Selected: {file.name}
            </p>
          )}

          {preview && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">Original Image</h2>
              <img
                src={preview}
                alt="Original image"
                className="max-h-80 w-full rounded-xl border object-contain"
              />
            </div>
          )}

          {file && (
            <button
              onClick={enhanceImage}
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Enhancing Image..." : "Enhance Image with AI"}
            </button>
          )}

          {loading && (
            <p className="mt-4 text-center text-sm text-slate-600">
              AI model is processing your image. First use may take longer
              while the model downloads. Please keep this page open.
            </p>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {enhanced && (
            <div className="mt-8 border-t pt-6">
              <h2 className="mb-3 text-xl font-bold">
                AI Enhanced Image (2x)
              </h2>

              <img
                src={enhanced}
                alt="AI enhanced image"
                className="max-h-96 w-full rounded-xl border object-contain"
              />

              <button
                onClick={downloadImage}
                className="mt-5 w-full rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
              >
                Download Enhanced Image
              </button>
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-slate-500">
          AI processing runs in your browser. Your image is not uploaded
          to our server.
        </p>
      </div>
    </main>
  );
}
