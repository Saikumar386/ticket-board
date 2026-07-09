"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import StatusChip from "@/components/StatusChip";
import EmptyState from "@/components/EmptyState";
import {
  getJobById,
  submitApplication,
  hasApplied,
  toggleSaved,
  getSavedIds,
} from "@/lib/store";

function formatSalary(min, max, currency) {
  if (!min && !max) return null;
  const fmt = (n) => `${(n / 100000).toFixed(0)}L`;
  if (currency === "INR") return `₹${fmt(min)}–${fmt(max)} / yr`;
  return `${currency} ${min}–${max}`;
}

export default function JobDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [job, setJob] = useState(undefined);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "", resumeUrl: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    const j = getJobById(id);
    setJob(j);
    setSaved(getSavedIds().includes(id));
  }, [id]);

  if (job === undefined) return null;

  if (job === null) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16">
        <EmptyState
          title="This ticket doesn&apos;t exist"
          body="It may have been removed, or the link is incorrect."
          action={
            <Link href="/" className="font-mono text-sm underline text-teal">
              Back to all roles
            </Link>
          }
        />
      </div>
    );
  }

  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.resumeUrl.trim()) e.resumeUrl = "Add a link to your resume (Drive, GitHub, etc.).";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    if (hasApplied(job.id, form.email)) {
      setAlreadyApplied(true);
      return;
    }

    submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      ...form,
    });
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
      <Link href="/" className="font-mono text-xs text-slate hover:text-ink">
        ← Back to all roles
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate">
            <span>#{job.ticketId}</span>
            <span aria-hidden>·</span>
            <span>Filed {job.postedAt}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
            {job.title}
          </h1>
          <p className="text-slate mt-1">
            {job.company} · {job.location} · {job.type}
          </p>
        </div>
        <button
          onClick={() => setSaved(toggleSaved(job.id).includes(job.id))}
          className={`shrink-0 font-mono text-xs px-2.5 py-1.5 rounded-md border transition-colors ${
            saved
              ? "border-amber bg-amber/15 text-[#8a5a06]"
              : "border-border text-slate hover:border-ink"
          }`}
        >
          {saved ? "★ Saved" : "☆ Save"}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        <StatusChip tone={job.status === "OPEN" ? "OPEN" : "CLOSED"}>
          {job.status}
        </StatusChip>
        {job.remote === "Remote" && <StatusChip tone="Remote">Remote</StatusChip>}
        {salary && <span className="font-mono text-sm text-ink">{salary}</span>}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-4">
        {job.tags.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2 py-0.5 rounded border border-border text-slate"
          >
            {t}
          </span>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-wide text-slate">
          Description
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/90">{job.description}</p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-xs uppercase tracking-wide text-slate">
          Requirements
        </h2>
        <ul className="mt-2 space-y-1.5">
          {job.requirements.map((r, i) => (
            <li key={i} className="text-[15px] text-ink/90 flex gap-2">
              <span className="text-teal font-mono">–</span> {r}
            </li>
          ))}
        </ul>
      </section>

      {/* Apply */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-display text-xl font-semibold">
          {job.status === "OPEN" ? "Apply to this ticket" : "This ticket is closed"}
        </h2>

        {job.status !== "OPEN" ? (
          <p className="text-sm text-slate mt-2">
            This role is no longer accepting applications.
          </p>
        ) : submitted ? (
          <div className="mt-4 border border-teal/30 bg-teal/10 rounded-lg p-5">
            <p className="font-mono text-sm text-teal">✓ Application submitted</p>
            <p className="text-sm text-ink/80 mt-1">
              {job.company} will follow up at {form.email}.{" "}
              <Link href="/applications" className="underline text-teal">
                Track it here.
              </Link>
            </p>
          </div>
        ) : alreadyApplied ? (
          <div className="mt-4 border border-amber/40 bg-amber/10 rounded-lg p-5">
            <p className="font-mono text-sm text-[#8a5a06]">
              You&apos;ve already applied to this ticket with {form.email}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 max-w-md" noValidate>
            <div>
              <label htmlFor="name" className="font-mono text-[11px] uppercase text-slate">
                Full name
              </label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-teal outline-none"
              />
              {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="font-mono text-[11px] uppercase text-slate">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-teal outline-none"
              />
              {errors.email && <p className="text-danger text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="resumeUrl" className="font-mono text-[11px] uppercase text-slate">
                Resume link
              </label>
              <input
                id="resumeUrl"
                placeholder="https://…"
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-teal outline-none"
              />
              {errors.resumeUrl && (
                <p className="text-danger text-xs mt-1">{errors.resumeUrl}</p>
              )}
            </div>
            <div>
              <label htmlFor="note" className="font-mono text-[11px] uppercase text-slate">
                Note (optional)
              </label>
              <textarea
                id="note"
                rows={4}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-teal outline-none"
              />
            </div>
            <button
              type="submit"
              className="font-mono text-sm px-4 py-2.5 rounded-md bg-ink text-paper hover:bg-teal transition-colors"
            >
              Submit application
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
