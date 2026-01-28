"use client";

import { useState } from "react";
import { AdFormData } from "@/types/ad";
import MusicSelector from "./MusicSelector";
import ErrorBanner from "./ErrorBanner";

export default function AdForm() {
  const [form, setForm] = useState<AdFormData>({
    campaignName: "",
    objective: "Traffic",
    adText: "",
    cta: "",
    musicOption: "existing",
  });

  const [error, setError] = useState<string | null>(null);

  function validate(): boolean {
    if (form.campaignName.length < 3) {
      setError("Campaign name must be at least 3 characters.");
      return false;
    }

    if (form.adText.length === 0 || form.adText.length > 100) {
      setError("Ad text must be between 1 and 100 characters.");
      return false;
    }

    if (form.musicOption === "none" && form.objective === "Conversions") {
      setError("Music is required for Conversion campaigns.");
      return false;
    }

    return true;
  }

  async function handleSubmit() {
    setError(null);
    if (!validate()) return;

    // simulate API call
    try {
      // submitAd(form)
      alert("Ad submitted successfully!");
    } catch {
      setError("Failed to submit ad. Please try again.");
    }
  }

  return (
    <div className="space-y-4 max-w-md">
      {error && <ErrorBanner message={error} />}

      <input
        className="border-2 rounded-lg text-black p-2 w-full"
        placeholder="Campaign Name"
        onChange={(e) => setForm({ ...form, campaignName: e.target.value })}
      />

      <select
        title="objective"
        className="border-2 text-black rounded-lg p-2 w-full"
        onChange={(e) =>
          setForm({
            ...form,
            objective: e.target.value as any,
          })
        }
      >
        <option>Traffic</option>
        <option>Conversions</option>
      </select>

      <textarea
        className="border-2 rounded-lg text-black placeholder:text-black/50 p-2 w-full"
        maxLength={100}
        placeholder="Ad Text"
        onChange={(e) => setForm({ ...form, adText: e.target.value })}
      />

      <MusicSelector form={form} setForm={setForm} />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Ad
      </button>
    </div>
  );
}
