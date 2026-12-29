"use client";

import { useState } from "react";
import { Calculator, Percent, RotateCcw } from "lucide-react";

type Mode = "of" | "what" | "increase" | "decrease";

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const a = Number(first);
    const b = Number(second);

    if (first.trim() === "" || second.trim() === "") {
      setError("Please enter both numbers.");
      setResult(null);
      return;
    }

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      setError("Please enter valid numbers.");
      setResult(null);
      return;
    }

    if (mode === "what" && b === 0) {
      setError("The second number cannot be zero.");
      setResult(null);
      return;
    }

    if (mode === "decrease" && a === 0) {
      setError("The original value cannot be zero.");
      setResult(null);
      return;
    }

    let answer = 0;

    if (mode === "of") answer = (a / 100) * b;
    if (mode === "what") answer = (a / b) * 100;
    if (mode === "increase") answer = ((b - a) / a) * 100;
    if (mode === "decrease") answer = ((a - b) / a) * 100;

    setResult(answer);
    setError("");
  };

  const reset = () => {
    setFirst("");
    setSecond("");
    setResult(null);
    setError("");
  };

  const modes = [
    { id: "of", label: "Percentage of a Number" },
    { id: "what", label: "What Percentage?" },
    { id: "increase", label: "Percentage Increase" },
    { id: "decrease", label: "Percentage Decrease" },
  ] as const;

  const firstLabel =
    mode === "of"
      ? "Percentage (%)"
      : mode === "what"
      ? "First Number"
      : "Original Value";

  const secondLabel =
    mode === "of"
      ? "Number"
      : mode === "what"
      ? "Total Number"
      : "New Value";

  const format = (value: number) =>
    Number(value.toFixed(6)).toLocaleString();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
            <Percent size={32} />
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Percentage Calculator
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Calculate percentages, increases and decreases quickly and easily.
          </p>
        </div>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
          <h2 className="mb-4 text-lg font-semibold">
            Select Calculation
          </h2>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {modes.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMode(item.id);
                  setResult(null);
                  setError("");
                }}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                  mode === item.id
                    ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                    : "border-gray-200 hover:border-blue-400 dark:border-gray-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                {firstLabel}
              </label>
              <input
                type="number"
                value={first}
                onChange={(e) => setFirst(e.target.value)}
                placeholder="Enter value"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {secondLabel}
              </label>
              <input
                type="number"
                value={second}
                onChange={(e) => setSecond(e.target.value)}
                placeholder="Enter value"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={calculate}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                <Calculator size={19} />
                Calculate
              </button>

              <button
                onClick={reset}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-5 py-3 font-semibold hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                <RotateCcw size={18} />
                Reset
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          {result !== null && (
            <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Your Result
              </p>
              <p className="mt-2 break-words text-3xl font-bold text-blue-700 dark:text-blue-300">
                {format(result)}
                {mode !== "of" && " %"}
              </p>
            </div>
          )}
        </section>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-2 text-lg font-semibold">
            How to Use
          </h2>
          <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
            Select a calculation type, enter both numbers and press
            Calculate to see your result. Use Reset to start again.
          </p>
        </div>
      </div>
    </main>
  );
}
