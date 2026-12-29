
"use client";

import { useEffect, useState } from "react";

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [compressed, setCompressed] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [quality, setQuality] = useState(80);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (compressed) URL.revokeObjectURL(compressed);
    };
  }, [preview, compressed]);

  const handleFile = (selected: File | undefined) => {
    if (!selected) return;

    if (!selected.type.startsWith("image/") ||
        !["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      return;
    }

    if (selected.size > 20 * 1024 * 1024) {
      setError("Maximum image size is 20 MB.");
      return;
    }

    setFile(selected);
    setOriginalSize(selected.size);
    setPreview(URL.createObjectURL(selected));
    setCompressed("");
    setCompressedSize(0);
    setError("");
  };

  const compressImage = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;

      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas is not supported.");

      context.drawImage(bitmap, 0, 0);
      bitmap.close();

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => result ? resolve(result) : reject(new Error("Compression failed.")),
          "image/webp",
          quality / 100
        );
      });

      if (blob.type !== "image/webp") {
        throw new Error("WebP export is not supported by this browser.");
      }

      setCompressed(URL.createObjectURL(blob));
      setCompressedSize(blob.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Compression failed.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!compressed || !file) return;

    const link = document.createElement("a");
    link.href = compressed;
    link.download = `${file.name.replace(/\.[^.]+$/, "")}-compressed.webp`;
    link.click();
  };

  const formatSize = (size: number) =>
    size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(2)} MB`;

  const saving = originalSize
    ? ((originalSize - compressedSize) / originalSize) * 100
    : 0;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Image Compressor
          </h1>
          <p className="mt-3 text-slate-600">
            Compress images online for free without uploading them to a server.
          </p>
        </header>

        <section className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <label className="mb-3 block font-semibold">
            Select Image (JPG, PNG, WebP)
          </label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFile(e.target.files?.[0])}
            disabled={loading}
            className="w-full rounded-xl border p-3"
          />

          {preview && (
            <div className="mt-6">
              <p className="mb-2 font-semibold">Original Image</p>
              <img
                src={preview}
                alt="Original image preview"
                className="max-h-72 max-w-full rounded-xl border object-contain"
              />
              <p className="mt-2 text-sm text-slate-600">
                Original size: {formatSize(originalSize)}
              </p>
            </div>
          )}

          {file && (
            <div className="mt-7">
              <label className="mb-3 block font-semibold">
                Compression Quality: {quality}%
              </label>

              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => {
                  setQuality(Number(e.target.value));
                  setCompressed("");
                  setCompressedSize(0);
                }}
                disabled={loading}
                className="w-full"
              />

              <button
                onClick={compressImage}
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? "Compressing..." : "Compress Image"}
              </button>
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {compressed && (
            <div className="mt-8 border-t pt-6">
              <h2 className="mb-3 text-xl font-bold">
                Compressed Image
              </h2>

              <img
                src={compressed}
                alt="Compressed image preview"
                className="max-h-72 max-w-full rounded-xl border object-contain"
              />

              <div className="mt-4 space-y-2 text-sm">
                <p>Original: {formatSize(originalSize)}</p>
                <p>Compressed: {formatSize(compressedSize)}</p>
                <p>
                  {saving > 0
                    ? `Size reduced by ${saving.toFixed(1)}%`
                    : "The compressed image is not smaller than the original."}
                </p>
              </div>

              <button
                onClick={downloadImage}
                className="mt-5 w-full rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
              >
                Download Compressed Image
              </button>
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your images are processed locally in your browser.
        </p>
      </div>
    </main>
  );
}
