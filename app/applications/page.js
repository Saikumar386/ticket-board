"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import { getAllApplications } from "@/lib/store";

const statusTone = {
  SUBMITTED: "text-slate border-border bg-black/5",
  REVIEWED: "text-teal border-teal/30 bg-teal/10",
  SHORTLISTED: "text-[#8a5a06] border-amber/40 bg-amber/15",
  REJECTED: "text-danger border-danger/30 bg-danger/10",
};

export default function Applications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    setApps(getAllApplications());
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
      <p className="font-mono text-xs text-teal uppercase tracking-wide">Candidate view</p>
      <h1 className="font-display text-3xl font-semibold mt-2">My applications</h1>
      <p className="text-slate mt-2 text-sm">
        Every ticket you&apos;ve applied to from this browser, most recent first.
      </p>

      {apps.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No applications yet"
            body="Applications you submit will show up here so you can track their status."
            action={
              <Link href="/" className="font-mono text-sm underline text-teal">
                Browse open roles
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {apps.map((a) => (
            <div key={a.id} className="border border-border rounded-lg p-4 sm:p-5 bg-white/60">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/jobs/${a.jobId}`}
                    className="font-display font-semibold hover:text-teal transition-colors"
                  >
                    {a.jobTitle}
                  </Link>
                  <p className="text-sm text-slate">{a.company}</p>
                </div>
                <span
                  className={`font-mono text-[11px] uppercase px-2 py-0.5 rounded border ${
                    statusTone[a.status] || statusTone.SUBMITTED
                  }`}
                >
                  {a.status}
                </span>
              </div>
              <p className="font-mono text-xs text-slate mt-3">
                Applied {new Date(a.appliedAt).toLocaleDateString()} as {a.email}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
