
"use client";

import { useEffect, useRef, useState } from "react";

export default function AIImageEnhancer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    if (selected.size > 20 * 1024 * 1024) {
      setError("Maximum image size is 20 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setError("");
  };

  const downloadImage = async () => {
    if (!preview || !canvasRef.current) return;

    setLoading(true);
    setError("");

    try {
      const img = new Image();

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image could not be loaded."));
        img.src = preview;
      });

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Canvas is not supported.");

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
      ctx.drawImage(img, 0, 0);
      ctx.filter = "none";

      canvas.toBlob((blob) => {
        if (!blob) {
          setError("Could not create enhanced image.");
          setLoading(false);
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "toolnest-enhanced-image.png";
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setLoading(false);
      }, "image/png");
    } catch {
      setError("Image enhancement failed. Please try again.");
      setLoading(false);
    }
  };

  const resetSettings = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
  };

  const filterStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Image Enhancer
          </h1>
          <p className="mt-3 text-slate-600">
            Improve your images with free brightness, contrast and
            saturation adjustments.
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
            <>
              <div className="mt-6">
                <h2 className="mb-3 font-semibold">Image Preview</h2>
                <img
                  src={preview}
                  alt="Image preview"
                  style={filterStyle}
                  className="max-h-96 w-full rounded-xl border object-contain"
                />
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <label className="mb-2 block font-semibold">
                    Brightness: {brightness}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold">
                    Contrast: {contrast}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold">
                    Saturation: {saturation}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={saturation}
                    onChange={(e) => setSaturation(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              <button
                onClick={resetSettings}
                disabled={loading}
                className="mt-6 w-full rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100"
              >
                Reset Adjustments
              </button>

              <button
                onClick={downloadImage}
                disabled={loading}
                className="mt-3 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Download Enhanced Image"}
              </button>
            </>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </section>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your images are processed locally in your browser.
          No image is uploaded to our server.
        </p>
      </div>
    </main>
  );
}

