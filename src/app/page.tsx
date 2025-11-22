"use client";

import { FormEvent, useMemo, useState } from "react";

type KeywordIdea = {
  keyword: string;
  avgMonthlySearches: number;
  competition: string;
  topOfPageBidLow: number;
  topOfPageBidHigh: number;
};

const AVAILABLE_LOCATIONS = [
  { label: "India", value: "IN" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "GB" },
  { label: "United Arab Emirates", value: "AE" },
  { label: "Australia", value: "AU" },
];

export default function KeywordIdeasPage() {
  const [keywordsInput, setKeywordsInput] = useState("");
  const [location, setLocation] = useState(AVAILABLE_LOCATIONS[0].value);
  const [ideas, setIdeas] = useState<KeywordIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const keywords = useMemo(
    () =>
      keywordsInput
        .split("\n")
        .map((keyword) => keyword.trim())
        .filter(Boolean),
    [keywordsInput]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!keywords.length) {
      setError("Add at least one keyword to continue.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/keyword-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords, location }),
      });

      if (!response.ok) {
        throw new Error("Unable to fetch keyword ideas right now.");
      }

      const payload = await response.json();
      setIdeas(payload?.data ?? []);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setIdeas([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Google Ads API
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Keyword Ideas
          </h1>
          <p className="text-base text-slate-600">
            Paste trade keywords from SilkrouteX, pick a market, and preview
            estimated volume, competition, and suggested bids before syncing
            with your campaigns.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm transition hover:border-slate-300"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">
              Product keywords
              <span className="text-slate-400"> (one per line)</span>
            </span>
            <textarea
              value={keywordsInput}
              onChange={(event) => setKeywordsInput(event.target.value)}
              rows={5}
              placeholder="Please&#10;Enter Product Name"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-inner outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
            <span className="text-sm text-slate-500">
              Separate product variations or trade tags to uncover richer search
              intent.
            </span>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700">Location</span>
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-inner outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            >
              {AVAILABLE_LOCATIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span className="text-sm text-slate-500">
              Controls the market for volume, competition and bid estimates.
            </span>
          </label>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !keywords.length}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? "Getting keyword ideas..." : "Get keyword ideas"}
          </button>
        </form>

        {ideas.length > 0 && (
          <section aria-live="polite" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Results</h2>
              <p className="text-sm text-slate-500">
                Showing {ideas.length} keyword{ideas.length === 1 ? "" : "s"}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="min-w-full table-fixed divide-y divide-slate-200">
                <thead className="bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Keyword</th>
                    <th className="px-5 py-4 font-semibold">
                      Avg monthly searches
                    </th>
                    <th className="px-5 py-4 font-semibold">Competition</th>
                    <th className="px-5 py-4 font-semibold">Top of page bid</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 bg-white text-sm text-slate-700">
                  {ideas.map((idea) => (
                    <tr key={idea.keyword} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4 font-medium text-slate-900">
                        {idea.keyword}
                      </td>
                      <td className="px-5 py-4 tabular-nums">
                        {idea.avgMonthlySearches.toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
                          {idea.competition}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm">
                        <div className="flex flex-col leading-tight text-slate-900">
                          <span className="font-semibold">
                            ₹{idea.topOfPageBidLow.toFixed(2)}
                          </span>
                          <span className="text-xs text-slate-500">
                            up to ₹{idea.topOfPageBidHigh.toFixed(2)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
