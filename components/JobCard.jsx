"use client";

import Link from "next/link";
import StatusChip from "./StatusChip";

function formatSalary(min, max, currency) {
  if (!min && !max) return null;
  const fmt = (n) => `${(n / 100000).toFixed(0)}L`;
  if (currency === "INR") return `₹${fmt(min)}–${fmt(max)} / yr`;
  return `${currency} ${min}–${max}`;
}

export default function JobCard({ job, saved, onToggleSave }) {
  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);

  return (
    <div className="group relative border border-border rounded-lg bg-white/60 hover:bg-white hover:border-ink/30 transition-colors p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-slate">
          <span>#{job.ticketId}</span>
          <span aria-hidden>·</span>
          <span>{job.postedAt}</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusChip tone={job.status === "OPEN" ? "OPEN" : "CLOSED"}>
            {job.status}
          </StatusChip>
          {job.remote === "Remote" && <StatusChip tone="Remote">Remote</StatusChip>}
        </div>
      </div>

      <Link href={`/jobs/${job.id}`} className="block mt-3">
        <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-teal transition-colors">
          {job.title}
        </h3>
      </Link>
      <p className="text-sm text-slate mt-1">
        {job.company} · {job.location}
      </p>

      {salary && (
        <p className="font-mono text-sm mt-3 text-ink">{salary}</p>
      )}

      <div className="flex flex-wrap gap-1.5 mt-4">
        {job.tags.slice(0, 4).map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2 py-0.5 rounded border border-border text-slate"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
        <Link
          href={`/jobs/${job.id}`}
          className="font-mono text-xs px-3 py-1.5 rounded-md bg-ink text-paper hover:bg-teal transition-colors"
        >
          View ticket →
        </Link>
        {onToggleSave && (
          <button
            onClick={() => onToggleSave(job.id)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved jobs" : "Save this job"}
            className={`font-mono text-xs px-2 py-1 rounded-md border transition-colors ${
              saved
                ? "border-amber bg-amber/15 text-[#8a5a06]"
                : "border-border text-slate hover:border-ink"
            }`}
          >
            {saved ? "★ Saved" : "☆ Save"}
          </button>
        )}
      </div>
    </div>
  );
}
