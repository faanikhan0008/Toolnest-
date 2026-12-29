"use client";

import { useRef, useState } from "react";
import { Download, Image as ImageIcon, Upload, X } from "lucide-react";

export default function ImageResizerPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [locked, setLocked] = useState(true);
  const [originalRatio, setOriginalRatio] = useState(4 / 3);
  const [format, setFormat] = useState("image/png");
  const [busy, setBusy] = useState(false);

  function handleFile(selected: File | undefined) {
    if (!selected || !selected.type.startsWith("image/")) return;

    const url = URL.createObjectURL(selected);
    const img = new Image();

    img.onload = () => {
      setFile(selected);
      setPreview(url);
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      setOriginalRatio(img.naturalWidth / img.naturalHeight);
    };

    img.src = url;
  }

  function updateWidth(value: number) {
    setWidth(value);
    if (locked && value > 0) {
      setHeight(Math.max(1, Math.round(value / originalRatio)));
    }
  }

  function updateHeight(value: number) {
    setHeight(value);
    if (locked && value > 0) {
      setWidth(Math.max(1, Math.round(value * originalRatio)));
    }
  }

  function reset() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function downloadImage() {
    if (!file || !preview || width < 1 || height < 1) return;

    setBusy(true);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setBusy(false);
        return;
      }

      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {
        if (!blob) {
          setBusy(false);
          return;
        }

        const link = document.createElement("a");
        const outputUrl = URL.createObjectURL(blob);
        link.href = outputUrl;
        link.download = `toolnest-resized.${format === "image/jpeg" ? "jpg" : "png"}`;
        link.click();

        URL.revokeObjectURL(outputUrl);
        setBusy(false);
      }, format);
    };

    img.onerror = () => setBusy(false);
    img.src = preview;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <ImageIcon size={28} />
          </div>
          <h1 className="text-3xl font-bold">Image Resizer</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Resize your images to any custom dimensions for free.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          {!file ? (
            <button
              onClick={() => inputRef.current?.click()}
              className="flex min-h-56 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 px-4 text-center hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/30 dark:hover:bg-blue-950/50"
            >
              <Upload size={36} className="mb-3 text-blue-600" />
              <span className="font-semibold">Click to upload an image</span>
              <span className="mt-2 text-sm text-slate-500">
                JPG, PNG, WebP and other browser-supported images
              </span>
            </button>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="break-all text-sm font-medium">{file.name}</p>
                <button onClick={reset} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                  <X size={20} />
                </button>
              </div>

              <div className="flex justify-center rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                <img
                  src={preview}
                  alt="Uploaded image preview"
                  className="max-h-72 max-w-full rounded-lg object-contain"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium">
                  Width (px)
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={width}
                    onChange={(e) => updateWidth(Number(e.target.value))}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>

                <label className="text-sm font-medium">
                  Height (px)
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={height}
                    onChange={(e) => updateHeight(Number(e.target.value))}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>
              </div>

              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={locked}
                  onChange={(e) => setLocked(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
                Keep original aspect ratio
              </label>

              <label className="block text-sm font-medium">
                Download format
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="image/png">PNG</option>
                  <option value="image/jpeg">JPG</option>
                </select>
              </label>

              <button
                onClick={downloadImage}
                disabled={busy || width < 1 || height < 1 || width > 10000 || height > 10000}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={19} />
                {busy ? "Processing..." : "Resize & Download"}
              </button>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Your images are resized directly in your browser.
        </p>
      </div>
    </main>
  );
}
