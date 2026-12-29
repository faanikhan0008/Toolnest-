
"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";

export default function QRCodeGenerator() {
  const [text, setText] = useState("");
  const [qrImage, setQrImage] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQR = async () => {
    if (!text.trim()) {
      alert("Please enter text or a URL.");
      return;
    }

    try {
      setLoading(true);
      const image = await QRCode.toDataURL(text, {
        width: 500,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      setQrImage(image);
    } catch {
      alert("QR code could not be generated.");
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    if (!qrImage) return;

    const link = document.createElement("a");
    link.href = qrImage;
    link.download = "toolnest-qr-code.png";
    link.click();
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30">
            <QrCode size={34} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            QR Code Generator
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Create and download QR codes for URLs, text and more.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <label
            htmlFor="qr-text"
            className="mb-2 block font-semibold text-gray-800 dark:text-gray-200"
          >
            Enter Text or URL
          </label>

          <textarea
            id="qr-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://example.com"
            rows={4}
            className="w-full rounded-xl border border-gray-300 bg-white p-4 text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />

          <button
            onClick={generateQR}
            disabled={loading}
            className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate QR Code"}
          </button>

          {qrImage && (
            <div className="mt-8 text-center">
              <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                Your QR Code
              </h2>

              <div className="mx-auto inline-block rounded-xl border border-gray-200 bg-white p-4">
                <img
                  src={qrImage}
                  alt="Generated QR Code"
                  className="h-64 w-64 max-w-full object-contain"
                />
              </div>

              <button
                onClick={downloadQR}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
              >
                <Download size={20} />
                Download PNG
              </button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Free QR code generation. No account required.
        </p>
      </div>
    </main>
  );
}
