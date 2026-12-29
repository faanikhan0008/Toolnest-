
"use client";

import { useState } from "react";
import {
  LockKeyhole,
  Copy,
  RefreshCw,
  Check,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let characters = "";

    if (uppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) characters += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) characters += "0123456789";
    if (symbols) characters += "!@#$%^&*()_+-=[]{}<>?";

    if (!characters) {
      setPassword("");
      return;
    }

    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    const newPassword = Array.from(
      randomValues,
      (value) => characters[value % characters.length]
    ).join("");

    setPassword(newPassword);
    setCopied(false);
  };

  const copyPassword = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const strength = () => {
    let score = 0;

    if (length >= 12) score++;
    if (length >= 16) score++;
    if (uppercase) score++;
    if (lowercase) score++;
    if (numbers) score++;
    if (symbols) score++;

    if (score >= 5) return "Strong";
    if (score >= 3) return "Medium";
    return "Weak";
  };

  const strengthColor =
    strength() === "Strong"
      ? "bg-green-500"
      : strength() === "Medium"
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
            <LockKeyhole size={32} />
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Password Generator
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Create strong and secure random passwords in seconds.
            Free and easy to use.
          </p>
        </div>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
          <h2 className="mb-4 text-lg font-semibold">
            Your Password
          </h2>

          <div className="flex gap-2">
            <div className="flex min-w-0 flex-1 items-center rounded-xl border border-gray-300 bg-gray-50 px-4 dark:border-gray-700 dark:bg-gray-950">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                readOnly
                placeholder="Your password will appear here"
                className="w-full min-w-0 bg-transparent py-4 font-mono text-sm outline-none"
              />

              <button
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 shrink-0 text-gray-500 hover:text-blue-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button
              onClick={copyPassword}
              disabled={!password}
              className="rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700 disabled:opacity-50"
              aria-label="Copy password"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>

          {copied && (
            <p className="mt-2 text-sm text-green-600">
              Password copied successfully!
            </p>
          )}

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-semibold">
                Password Length
              </label>

              <span className="rounded-lg bg-blue-100 px-3 py-1 font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                {length}
              </span>
            </div>

            <input
              type="range"
              min="6"
              max="64"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-blue-600"
            />

            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>6 characters</span>
              <span>64 characters</span>
            </div>
          </div>

          <div className="mt-7">
            <h3 className="mb-4 font-semibold">
              Character Options
            </h3>

            <div className="space-y-4">
              <label className="flex cursor-pointer items-center justify-between">
                <div>
                  <p className="font-medium">Uppercase Letters</p>
                  <p className="text-xs text-gray-500">A-Z</p>
                </div>
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => setUppercase(e.target.checked)}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between">
                <div>
                  <p className="font-medium">Lowercase Letters</p>
                  <p className="text-xs text-gray-500">a-z</p>
                </div>
                <input
                  type="checkbox"
                  checked={lowercase}
                  onChange={(e) => setLowercase(e.target.checked)}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between">
                <div>
                  <p className="font-medium">Numbers</p>
                  <p className="text-xs text-gray-500">0-9</p>
                </div>
                <input
                  type="checkbox"
                  checked={numbers}
                  onChange={(e) => setNumbers(e.target.checked)}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between">
                <div>
                  <p className="font-medium">Symbols</p>
                  <p className="text-xs text-gray-500">!@#$%^&*</p>
                </div>
                <input
                  type="checkbox"
                  checked={symbols}
                  onChange={(e) => setSymbols(e.target.checked)}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            </div>
          </div>

          <button
            onClick={generatePassword}
            disabled={!uppercase && !lowercase && !numbers && !symbols}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={19} />
            Generate Password
          </button>

          <div className="mt-6 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 font-semibold">
                <ShieldCheck size={19} />
                Password Strength
              </span>

              <span className="text-sm font-semibold">
                {strength()}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className={`h-full rounded-full transition-all ${strengthColor}`}
                style={{
                  width:
                    strength() === "Strong"
                      ? "100%"
                      : strength() === "Medium"
                      ? "60%"
                      : "30%",
                }}
              />
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Use a longer password with a mix of character types
              for better security.
            </p>
          </div>
        </section>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-2 text-lg font-semibold">
            Why Use a Password Generator?
          </h2>

          <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
            A random password can help protect your online accounts.
            Create unique passwords using letters, numbers and
            symbols. Password generation happens locally in your
            browser.
          </p>
        </div>
      </div>
    </main>
  );
}
