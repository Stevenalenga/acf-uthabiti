"use client";

import { useState } from "react";

export default function CfpInboxPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = async (event) => {
    event?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/cfp/submissions", {
        headers: { "x-cfp-review-password": password },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load submissions");
        setLoaded(false);
        return;
      }
      setRows(data.data || []);
      setLoaded(true);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const download = async (storedFile, originalName) => {
    const res = await fetch(`/api/cfp/file/${storedFile}`, {
      headers: { "x-cfp-review-password": password },
    });
    if (!res.ok) {
      setError("Download failed");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = originalName || storedFile;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#FFF8F6] px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#E5553C]">
          Private trial inbox
        </p>
        <h1 className="mt-2 text-3xl font-bold">CFP submissions</h1>

        <form onSubmit={load} className="mt-6 flex flex-wrap items-end gap-3">
          <label className="text-sm">
            Review password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-64 rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[#E5553C] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Loading…" : "Open inbox"}
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        {loaded && (
          <p className="mt-4 text-sm text-gray-600">{rows.length} submission(s)</p>
        )}

        <div className="mt-4 space-y-4">
          {rows.map((row) => (
            <article
              key={row.reference}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-[#E5553C]">
                    {row.reference}
                    {row.kind ? ` · ${row.kind}` : ""}
                  </p>
                  <h2 className="text-lg font-semibold">{row.abstractTitle}</h2>
                  <p className="text-sm text-gray-600">
                    {row.fullName} · {row.organization} · {row.country}
                  </p>
                  <p className="text-sm text-gray-600">{row.email}</p>
                  <p className="mt-2 text-sm">
                    <strong>Theme:</strong> {row.theme}
                    {row.subTheme ? ` — ${row.subTheme}` : ""}
                  </p>
                  <p className="text-sm text-gray-600">
                    {[row.presentationFormat, row.duration, row.language, row.preferredTiming]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                {row.storedFile && (
                  <button
                    type="button"
                    onClick={() => download(row.storedFile, row.originalFileName)}
                    className="rounded-lg border border-[#E5553C] px-3 py-1.5 text-sm font-semibold text-[#E5553C]"
                  >
                    Download file
                  </button>
                )}
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-gray-700">
                {row.abstractText}
              </p>
              {row.authors && (
                <p className="mt-3 text-sm text-gray-600">
                  <strong>Authors:</strong>{" "}
                  {(() => {
                    try {
                      return JSON.parse(row.authors)
                        .map((author) => `${author.fullName}${author.role ? ` (${author.role})` : ""}`)
                        .join("; ");
                    } catch {
                      return row.authors;
                    }
                  })()}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
