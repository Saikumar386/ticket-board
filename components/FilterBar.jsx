"use client";

export default function FilterBar({ filters, setFilters, categories, locations }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <div className="border border-border rounded-lg bg-white/60 p-4 sm:p-5 space-y-4">
      <div>
        <label htmlFor="q" className="font-mono text-[11px] uppercase text-slate">
          Search
        </label>
        <input
          id="q"
          type="text"
          placeholder="Title, company, or tag…"
          value={filters.q}
          onChange={(e) => update("q", e.target.value)}
          className="mt-1 w-full rounded-md border border-border bg-paper px-3 py-2 text-sm focus:border-teal outline-none"
        />
      </div>

      <div>
        <label htmlFor="category" className="font-mono text-[11px] uppercase text-slate">
          Category
        </label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => update("category", e.target.value)}
          className="mt-1 w-full rounded-md border border-border bg-paper px-3 py-2 text-sm focus:border-teal outline-none"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="location" className="font-mono text-[11px] uppercase text-slate">
          Location
        </label>
        <select
          id="location"
          value={filters.location}
          onChange={(e) => update("location", e.target.value)}
          className="mt-1 w-full rounded-md border border-border bg-paper px-3 py-2 text-sm focus:border-teal outline-none"
        >
          <option value="">All locations</option>
          {locations.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className="font-mono text-[11px] uppercase text-slate">Type</span>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {["Full-time", "Contract", "Internship"].map((t) => {
            const active = filters.type === t;
            return (
              <button
                key={t}
                onClick={() => update("type", active ? "" : t)}
                className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                  active
                    ? "bg-ink text-paper border-ink"
                    : "border-border text-slate hover:border-ink"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={filters.remoteOnly}
          onChange={(e) => update("remoteOnly", e.target.checked)}
          className="accent-teal"
        />
        Remote only
      </label>

      <button
        onClick={() =>
          setFilters({ q: "", category: "", location: "", type: "", remoteOnly: false })
        }
        className="font-mono text-[11px] text-slate hover:text-ink underline underline-offset-2"
      >
        Clear filters
      </button>
    </div>
  );
}
