
"use client";

import { useState } from "react";
import {
  Braces,
  Copy,
  Download,
  Trash2,
  CheckCircle,
  AlertCircle,
  Minimize2,
  AlignLeft,
} from "lucide-react";

export default function JSONFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const formatJSON = () => {
    clearMessages();

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);

      setOutput(formatted);
      setSuccess("JSON formatted successfully!");
    } catch (err) {
      setOutput("");
      setError(
        err instanceof Error ? err.message : "Invalid JSON."
      );
    }
  };

  const minifyJSON = () => {
    clearMessages();

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);

      setOutput(minified);
      setSuccess("JSON minified successfully!");
    } catch (err) {
      setOutput("");
      setError(
        err instanceof Error ? err.message : "Invalid JSON."
      );
    }
  };

  const validateJSON = () => {
    clearMessages();

    try {
      JSON.parse(input);
      setSuccess("Valid JSON! Your JSON syntax is correct.");
      setOutput("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid JSON."
      );
      setOutput("");
    }
  };

  const copyJSON = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setSuccess("JSON copied to clipboard!");
      setError("");
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  };

  const downloadJSON = () => {
    if (!output) return;

    const blob = new Blob([output], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "formatted.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError("");
    setSuccess("");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
            <Braces size={32} />
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            JSON Formatter
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Format, beautify, minify and validate JSON instantly.
            Free and easy to use.
          </p>
        </div>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              Input JSON
            </h2>

            <button
              onClick={clearAll}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          </div>

          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              clearMessages();
            }}
            placeholder={'Paste your JSON here...\n\n{\n  "name": "ToolNest",\n  "type": "Tools Website"\n}'}
            spellCheck={false}
            className="min-h-[220px] w-full resize-y rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950"
          />

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              onClick={formatJSON}
              disabled={!input.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <AlignLeft size={18} />
              Format JSON
            </button>

            <button
              onClick={minifyJSON}
              disabled={!input.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Minimize2 size={18} />
              Minify JSON
            </button>

            <button
              onClick={validateJSON}
              disabled={!input.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle size={18} />
              Validate JSON
            </button>
          </div>

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <span className="break-words">{error}</span>
            </div>
          )}

          {success && (
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-300">
              <CheckCircle size={19} />
              {success}
            </div>
          )}

          {output && (
            <div className="mt-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">
                  Output JSON
                </h2>

                <div className="flex gap-2">
                  <button
                    onClick={copyJSON}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                  >
                    <Copy size={16} />
                    Copy
                  </button>

                  <button
                    onClick={downloadJSON}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>

              <textarea
                value={output}
                readOnly
                spellCheck={false}
                className="min-h-[220px] w-full resize-y rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm outline-none dark:border-gray-700 dark:bg-gray-950"
              />
            </div>
          )}
        </section>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-2 text-lg font-semibold">
            What is a JSON Formatter?
          </h2>

          <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
            A JSON Formatter makes JSON data easier to read by
            organizing it with proper indentation. You can also
            minify JSON to reduce its size and validate its syntax
            to find errors. All processing happens directly in
            your browser.
          </p>
        </div>
      </div>
    </main>
  );
}
