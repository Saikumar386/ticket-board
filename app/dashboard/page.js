"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import StatusChip from "@/components/StatusChip";
import { getMyPostedJobs, getApplicationsForJob, closeJob } from "@/lib/store";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [expanded, setExpanded] = useState(null);

  const refresh = () => setJobs(getMyPostedJobs());

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
      <p className="font-mono text-xs text-teal uppercase tracking-wide">Employer view</p>
      <h1 className="font-display text-3xl font-semibold mt-2">My postings</h1>
      <p className="text-slate mt-2 text-sm">
        Roles you&apos;ve posted from this browser, and who has applied to each.
      </p>

      {jobs.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="You haven&apos;t posted any roles yet"
            body="Post a role and it will appear here with a running applicant count."
            action={
              <Link href="/post" className="font-mono text-sm underline text-teal">
                Post your first role
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {jobs.map((job) => {
            const apps = getApplicationsForJob(job.id);
            const isOpen = expanded === job.id;
            return (
              <div key={job.id} className="border border-border rounded-lg bg-white/60">
                <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-slate">
                      <span>#{job.ticketId}</span>
                      <StatusChip tone={job.status === "OPEN" ? "OPEN" : "CLOSED"}>
                        {job.status}
                      </StatusChip>
                    </div>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="font-display font-semibold hover:text-teal transition-colors block mt-1"
                    >
                      {job.title}
                    </Link>
                    <p className="text-sm text-slate">{job.company}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-sm">{apps.length} applicant{apps.length !== 1 ? "s" : ""}</p>
                    <div className="flex gap-2 mt-2 justify-end">
                      <button
                        onClick={() => setExpanded(isOpen ? null : job.id)}
                        className="font-mono text-[11px] text-teal underline"
                      >
                        {isOpen ? "Hide" : "View"}
                      </button>
                      <button
                        onClick={() => {
                          closeJob(job.id);
                          refresh();
                        }}
                        className="font-mono text-[11px] text-slate underline"
                      >
                        {job.status === "OPEN" ? "Close role" : "Reopen"}
                      </button>
                    </div>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-border p-4 sm:p-5">
                    {apps.length === 0 ? (
                      <p className="font-mono text-xs text-slate">No applicants yet.</p>
                    ) : (
                      <ul className="space-y-2">
                        {apps.map((a) => (
                          <li
                            key={a.id}
                            className="flex items-center justify-between text-sm border border-border rounded-md px-3 py-2"
                          >
                            <div>
                              <p className="font-medium">{a.name}</p>
                              <p className="text-xs text-slate">{a.email}</p>
                            </div>
                            <a
                              href={a.resumeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-[11px] text-teal underline"
                            >
                              Resume →
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
