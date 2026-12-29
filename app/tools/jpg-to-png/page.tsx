"use client";

import { useRef, useState } from "react";
import { Download, Image as ImageIcon, Upload, X } from "lucide-react";

export default function JpgToPng() {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("converted-image.png");
  const [converted, setConverted] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (file?: File) => {
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      alert("Please upload a JPG, PNG or WebP image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result as string);
      setFileName(file.name.replace(/\.[^/.]+$/, "") + ".png");
      setConverted(false);
    };

    reader.readAsDataURL(file);
  };

  const convertToPng = () => {
    if (!image) return;

    setLoading(true);

    const img = new window.Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        alert("Image conversion failed.");
        setLoading(false);
        return;
      }

      context.drawImage(img, 0, 0);

      const png = canvas.toDataURL("image/png");

      setImage(png);
      setConverted(true);
      setLoading(false);
    };

    img.onerror = () => {
      alert("Could not read this image.");
      setLoading(false);
    };

    img.src = image;
  };

  const downloadPng = () => {
    if (!image || !converted) return;

    const link = document.createElement("a");
    link.href = image;
    link.download = fileName;
    link.click();
  };

  const reset = () => {
    setImage(null);
    setConverted(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30">
            <ImageIcon size={34} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            JPG to PNG Converter
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Convert your JPG images into PNG format quickly and easily.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {!image ? (
            <div
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 p-10 text-center transition hover:border-blue-500 dark:border-gray-700"
            >
              <Upload className="mx-auto mb-4 text-blue-600" size={40} />
              <p className="font-semibold text-gray-800 dark:text-white">
                Click to upload an image
              </p>
              <p className="mt-2 text-sm text-gray-500">
                JPG, PNG or WebP supported
              </p>
            </div>
          ) : (
            <div className="text-center">
              <img
                src={image}
                alt="Selected image preview"
                className="mx-auto max-h-80 max-w-full rounded-xl object-contain"
              />

              <p className="mt-4 break-all text-sm text-gray-600 dark:text-gray-300">
                {fileName}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {!converted ? (
                  <button
                    onClick={convertToPng}
                    disabled={loading}
                    className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {loading ? "Converting..." : "Convert to PNG"}
                  </button>
                ) : (
                  <button
                    onClick={downloadPng}
                    className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                  >
                    <Download size={19} />
                    Download PNG
                  </button>
                )}

                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <X size={18} />
                  Remove
                </button>
              </div>

              {converted && (
                <p className="mt-4 font-medium text-green-600">
                  Image converted successfully!
                </p>
              )}
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files?.[0])}
          />
        </div>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Free image conversion. Your images are processed in your browser.
        </p>
      </div>
    </main>
  );
}
