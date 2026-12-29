"use client";

import { useState } from "react";
import {
  calculateZone2,
  formatMaxHr,
  formatRange,
  type Zone2Result,
} from "@/lib/zone2";

function parseOptionalNumber(value: string): number | null | "invalid" {
  const trimmed = value.trim();
  if (trimmed === "") return null;
  const parsed = Number.parseFloat(trimmed);
  if (!Number.isFinite(parsed)) return "invalid";
  return parsed;
}

export default function Zone2Client() {
  const [ageInput, setAgeInput] = useState("60");
  const [restingInput, setRestingInput] = useState("");
  const [maxHrInput, setMaxHrInput] = useState("");
  const [result, setResult] = useState<Zone2Result | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const clearOutcome = () => {
    setResult(null);
    setMessage(null);
  };

  const calculate = () => {
    const age = Number.parseFloat(ageInput);
    if (!Number.isFinite(age) || ageInput.trim() === "") {
      setResult(null);
      setMessage("Enter your age in years.");
      return;
    }
    if (age < 18 || age > 100) {
      setResult(null);
      setMessage("Enter an age between 18 and 100.");
      return;
    }

    const restingHr = parseOptionalNumber(restingInput);
    if (restingHr === "invalid") {
      setResult(null);
      setMessage("Resting heart rate must be a number, or leave it blank.");
      return;
    }
    if (restingHr !== null && (restingHr < 30 || restingHr > 120)) {
      setResult(null);
      setMessage("Enter a resting heart rate between 30 and 120, or leave it blank.");
      return;
    }

    const knownMaxHr = parseOptionalNumber(maxHrInput);
    if (knownMaxHr === "invalid") {
      setResult(null);
      setMessage("Known max heart rate must be a number, or leave it blank.");
      return;
    }
    if (knownMaxHr !== null && (knownMaxHr < 100 || knownMaxHr > 230)) {
      setResult(null);
      setMessage("Enter a known max heart rate between 100 and 230, or leave it blank.");
      return;
    }

    const estimatedMax = knownMaxHr ?? 208 - 0.7 * age;
    if (restingHr !== null && restingHr >= estimatedMax) {
      setResult(null);
      setMessage("Resting heart rate needs to be lower than max heart rate.");
      return;
    }

    setMessage(null);
    setResult(
      calculateZone2({
        age,
        restingHr,
        knownMaxHr,
      }),
    );
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-2xl md:p-12">
      <div className="space-y-8">
        <div>
          <label htmlFor="zone2-age" className="mb-3 block text-lg font-medium">
            Age (years)
          </label>
          <input
            id="zone2-age"
            type="number"
            inputMode="numeric"
            value={ageInput}
            onChange={(event) => {
              setAgeInput(event.target.value);
              clearOutcome();
            }}
            className="w-full rounded-3xl border border-gray-200 py-8 text-center text-5xl font-light md:text-6xl"
            min="18"
            max="100"
            step="1"
            required
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="zone2-resting" className="mb-3 block text-lg font-medium">
              Resting heart rate (optional)
            </label>
            <input
              id="zone2-resting"
              type="number"
              inputMode="numeric"
              value={restingInput}
              onChange={(event) => {
                setRestingInput(event.target.value);
                clearOutcome();
              }}
              placeholder="e.g. 70"
              className="w-full rounded-3xl border border-gray-200 py-6 text-center text-3xl font-light md:text-4xl"
              min="30"
              max="120"
              step="1"
            />
            <p className="mt-2 text-sm text-gray-500">Morning pulse, beats per minute.</p>
          </div>
          <div>
            <label htmlFor="zone2-max" className="mb-3 block text-lg font-medium">
              Known max heart rate (optional)
            </label>
            <input
              id="zone2-max"
              type="number"
              inputMode="numeric"
              value={maxHrInput}
              onChange={(event) => {
                setMaxHrInput(event.target.value);
                clearOutcome();
              }}
              placeholder="e.g. 166"
              className="w-full rounded-3xl border border-gray-200 py-6 text-center text-3xl font-light md:text-4xl"
              min="100"
              max="230"
              step="1"
            />
            <p className="mt-2 text-sm text-gray-500">Use a measured max if you have one.</p>
          </div>
        </div>

        <p className="text-center text-sm leading-relaxed text-gray-500">
          Max heart rate is your measured value, or 208 − 0.7 × age (Tanaka) when that field is blank. Zone 2 is shown as 60–70% of max, and as 60–70% of heart-rate reserve when resting heart rate is entered.
        </p>

        <button
          type="button"
          onClick={calculate}
          className="w-full rounded-3xl bg-green-600 px-4 py-6 text-xl font-semibold text-white transition hover:brightness-110 sm:text-2xl"
        >
          Calculate Zone 2 Heart Rate
        </button>

        {message ? <p className="rounded-2xl bg-amber-50 p-4 text-center text-amber-950">{message}</p> : null}

        {result ? (
          <div className="mt-2 space-y-6">
            <div className="rounded-3xl bg-green-50 p-6 text-center sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
                Primary range · {result.primaryMethod === "karvonen" ? "Karvonen heart-rate reserve" : "60–70% of max heart rate"}
              </p>
              <div className="mt-3 whitespace-nowrap text-4xl font-bold text-green-600 sm:text-5xl md:text-6xl">{formatRange(result.primaryRange)}</div>
              <p className="text-xl text-gray-600">beats per minute</p>
              <p className="mt-4 text-sm text-gray-500">
                {result.primaryMethod === "karvonen"
                  ? "Resting heart rate was entered, so Karvonen is the primary method."
                  : "No resting heart rate was entered, so 60–70% of max heart rate is the primary method."}{" "}
                Max heart rate used: {formatMaxHr(result.maxHr)} bpm (
                {result.maxHrSource === "measured" ? "your measured value" : "Tanaka estimate"}).
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-semibold text-gray-900">MAF-style reference</p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{result.mafHr}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  180 − age. A single reference ceiling, not a full zone range.
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-semibold text-gray-900">60–70% of max HR</p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{formatRange(result.percentMax)}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {result.primaryMethod === "percentMax" ? "Primary method for this calculation." : "Shown for comparison."}{" "}
                  Uses {formatMaxHr(result.maxHr)} bpm max.
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-semibold text-gray-900">Karvonen 60–70%</p>
                {result.karvonen ? (
                  <>
                    <p className="mt-2 text-3xl font-semibold text-gray-900">{formatRange(result.karvonen)}</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {result.primaryMethod === "karvonen" ? "Primary method for this calculation." : "Shown for comparison."}{" "}
                      Uses resting heart rate and heart-rate reserve.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-2 text-3xl font-semibold text-gray-400">—</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      Enter a resting heart rate to calculate 60–70% of heart-rate reserve.
                    </p>
                  </>
                )}
              </div>
            </div>

            <p className="rounded-2xl bg-slate-50 p-5 text-sm leading-relaxed text-gray-700">
              Talk test: after a short warm-up, you should be able to speak in full sentences, but not sing. If you can only gasp a few words, slow down. If you could sing, pick up the pace a little. When the watch and your breathing disagree, trust speech and effort.
            </p>

            <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-950">
              This zone 2 heart rate is an estimate, not medical advice. Formulas are averages. Check with your clinician before changing exercise, especially if you take heart-rate-lowering medicine or have a heart condition.
            </aside>
          </div>
        ) : null}
      </div>
    </div>
  );
}
