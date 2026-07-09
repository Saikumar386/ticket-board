"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import JobCard from "@/components/JobCard";
import FilterBar from "@/components/FilterBar";
import EmptyState from "@/components/EmptyState";
import { getAllJobs, getSavedIds, toggleSaved } from "@/lib/store";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [saved, setSaved] = useState([]);
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    location: "",
    type: "",
    remoteOnly: false,
  });

  useEffect(() => {
    setJobs(getAllJobs());
    setSaved(getSavedIds());
  }, []);

  const categories = useMemo(
    () => [...new Set(jobs.map((j) => j.category))].sort(),
    [jobs]
  );
  const locations = useMemo(
    () => [...new Set(jobs.map((j) => j.location))].sort(),
    [jobs]
  );

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (filters.q) {
        const hay = `${j.title} ${j.company} ${j.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(filters.q.toLowerCase())) return false;
      }
      if (filters.category && j.category !== filters.category) return false;
      if (filters.location && j.location !== filters.location) return false;
      if (filters.type && j.type !== filters.type) return false;
      if (filters.remoteOnly && j.remote !== "Remote") return false;
      return true;
    });
  }, [jobs, filters]);

  const handleToggleSave = (id) => setSaved(toggleSaved(id));

  const openCount = jobs.filter((j) => j.status === "OPEN").length;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="grain-bg -mx-5 sm:-mx-8 px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-teal uppercase tracking-wide">
            {openCount} open tickets right now
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight mt-3">
            Roles tracked like tickets.
            <br />
            Nothing lost in a spreadsheet.
          </h1>
          <p className="text-slate mt-4 text-base sm:text-lg max-w-xl">
            Every opening here gets a ticket ID, a status, and a clear owner —
            so you always know exactly where an application stands.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="#browse"
              className="font-mono text-sm px-4 py-2.5 rounded-md bg-ink text-paper hover:bg-teal transition-colors"
            >
              Browse open roles
            </Link>
            <Link
              href="/post"
              className="font-mono text-sm px-4 py-2.5 rounded-md border border-ink hover:bg-ink hover:text-paper transition-colors"
            >
              Post a role →
            </Link>
          </div>
        </div>
      </section>

      <section id="browse" className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
        <aside className="lg:sticky lg:top-24 h-fit">
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            locations={locations}
          />
        </aside>

        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="font-mono text-xs text-slate">
              {filtered.length} ticket{filtered.length !== 1 ? "s" : ""} matched
            </p>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No tickets match those filters"
              body="Try clearing a filter or searching a different term."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  saved={saved.includes(job.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
