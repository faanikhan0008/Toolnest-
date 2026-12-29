"use client";

import { useState } from "react";
import { CalendarDays, Cake, Clock, Heart } from "lucide-react";

export default function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState("");
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    nextDays: number;
    nextDate: string;
  } | null>(null);
  const [error, setError] = useState("");

  function calculateAge() {
    setError("");
    setResult(null);

    if (!birthDate) {
      setError("Please select your date of birth.");
      return;
    }

    const [year, month, day] = birthDate.split("-").map(Number);
    const birth = new Date(year, month - 1, day);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (
      birth.getFullYear() !== year ||
      birth.getMonth() !== month - 1 ||
      birth.getDate() !== day
    ) {
      setError("Please enter a valid date.");
      return;
    }

    if (birth > today) {
      setError("Date of birth cannot be in the future.");
      return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);
    let days = today.getDate() - day;

    if (days < 0) {
      months--;
      const previousMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      );
      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor(
      (today.getTime() - birth.getTime()) / 86400000
    );

    const currentYear = today.getFullYear();

    let nextBirthday = new Date(
      currentYear,
      month - 1,
      day
    );

    if (nextBirthday < today) {
      nextBirthday = new Date(
        currentYear + 1,
        month - 1,
        day
      );
    }

    const nextDays = Math.round(
      (nextBirthday.getTime() - today.getTime()) / 86400000
    );

    setResult({
      years,
      months,
      days,
      totalDays,
      nextDays,
      nextDate: nextBirthday.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    });
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <CalendarDays size={28} />
          </div>

          <h1 className="text-3xl font-bold">
            Age Calculator
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Calculate your exact age in years, months and days.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">

          <label className="block text-sm font-semibold">
            Enter Your Date of Birth

            <input
              type="date"
              value={birthDate}
              max={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => {
                setBirthDate(e.target.value);
                setResult(null);
                setError("");
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <button
            onClick={calculateAge}
            className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Calculate My Age
          </button>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-8 space-y-5">

              <div className="rounded-xl bg-blue-50 p-5 text-center dark:bg-blue-950/40">
                <Heart className="mx-auto mb-2 text-blue-600" size={28} />

                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Your Exact Age
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-3xl font-bold text-blue-600">
                      {result.years}
                    </p>
                    <p className="text-xs text-slate-500">Years</p>
                  </div>

                  <div>
                    <p className="text-3xl font-bold text-blue-600">
                      {result.months}
                    </p>
                    <p className="text-xs text-slate-500">Months</p>
                  </div>

                  <div>
                    <p className="text-3xl font-bold text-blue-600">
                      {result.days}
                    </p>
                    <p className="text-xs text-slate-500">Days</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <Clock className="mb-2 text-blue-600" size={23} />
                  <p className="text-sm text-slate-500">
                    Total Days Lived
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {result.totalDays.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">Days</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <Cake className="mb-2 text-blue-600" size={23} />
                  <p className="text-sm text-slate-500">
                    Next Birthday
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {result.nextDays}
                  </p>
                  <p className="text-xs text-slate-500">
                    Days remaining
                  </p>
                </div>

              </div>

              <div className="rounded-xl bg-slate-100 p-4 text-center dark:bg-slate-800">
                <p className="text-sm text-slate-500">
                  Your next birthday will be on
                </p>
                <p className="mt-1 font-semibold">
                  {result.nextDate}
                </p>
              </div>

            </div>
          )}

        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Calculate your age instantly and for free.
        </p>

      </div>
    </main>
  );
}
