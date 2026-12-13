"use client";

import { useState } from "react";
import { METERS_PER_MILE, cooperVo2FromMeters } from "@/lib/cooper";

type Unit = "miles" | "meters";

export default function VO2Estimator() {
  const [unit, setUnit] = useState<Unit>("miles");
  const [distanceInput, setDistanceInput] = useState("1.5");
  const [result, setResult] = useState<{ vo2: number; meters: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const switchUnit = (next: Unit) => {
    if (next === unit) return;
    const current = Number.parseFloat(distanceInput);
    if (Number.isFinite(current)) {
      const meters = unit === "miles" ? current * METERS_PER_MILE : current;
      const converted = next === "miles" ? meters / METERS_PER_MILE : meters;
      setDistanceInput(next === "miles" ? converted.toFixed(3) : Math.round(converted).toString());
    }
    setUnit(next);
    setResult(null);
    setMessage(null);
  };

  const calculateVO2 = () => {
    const value = Number.parseFloat(distanceInput);
    if (!Number.isFinite(value) || value <= 0) {
      setResult(null);
      setMessage("Enter a distance greater than zero.");
      return;
    }

    const meters = unit === "miles" ? value * METERS_PER_MILE : value;
    if (meters <= 504.9) {
      setResult(null);
      setMessage(
        "That distance is too short for the Cooper equation, which subtracts 504.9 meters before dividing. Cover more ground in the 12 minutes and try again.",
      );
      return;
    }

    setMessage(null);
    setResult({ vo2: cooperVo2FromMeters(meters), meters });
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-2xl md:p-12">
      <div className="mb-8 flex justify-center gap-4">
        <button
          type="button"
          onClick={() => switchUnit("miles")}
          className={`rounded-xl px-6 py-2 ${unit === "miles" ? "bg-green-600 text-white" : "bg-gray-100"}`}
        >
          Miles
        </button>
        <button
          type="button"
          onClick={() => switchUnit("meters")}
          className={`rounded-xl px-6 py-2 ${unit === "meters" ? "bg-green-600 text-white" : "bg-gray-100"}`}
        >
          Meters
        </button>
      </div>

      <div className="space-y-8">
        <div>
          <label htmlFor="cooper-distance" className="mb-3 block text-lg font-medium">
            Distance covered in 12 minutes ({unit})
          </label>
          <input
            id="cooper-distance"
            type="number"
            inputMode="decimal"
            value={distanceInput}
            onChange={(event) => {
              setDistanceInput(event.target.value);
              setResult(null);
            }}
            className="w-full rounded-3xl border border-gray-200 py-8 text-center text-5xl font-light md:text-6xl"
            step={unit === "miles" ? "0.01" : "1"}
            min="0"
          />
        </div>

        <p className="text-center text-sm leading-relaxed text-gray-500">
          Cooper equation: VO2 max = (meters − 504.9) / 44.73. The test is always 12 minutes, so time is not a separate input.
        </p>

        <button
          type="button"
          onClick={calculateVO2}
          className="w-full rounded-3xl bg-green-600 py-6 text-2xl font-semibold text-white transition hover:brightness-110"
        >
          Calculate VO2 Max
        </button>

        {message ? <p className="rounded-2xl bg-amber-50 p-4 text-center text-amber-950">{message}</p> : null}

        {result ? (
          <div className="mt-2 rounded-3xl bg-green-50 p-8 text-center">
            <div className="text-6xl font-bold text-green-600">{result.vo2.toFixed(1)}</div>
            <p className="text-xl text-gray-600">mL/kg/min</p>
            <p className="mt-4 text-sm text-gray-500">
              Estimated from {Math.round(result.meters).toLocaleString("en-US")} meters in 12 minutes.
            </p>
            {result.vo2 > 75 ? (
              <p className="mt-3 text-sm text-gray-600">
                That is an elite result. Confirm the unit and that the distance was covered in 12 minutes, not a longer run.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
