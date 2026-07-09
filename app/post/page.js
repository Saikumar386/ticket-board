"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJob } from "@/lib/store";

const empty = {
  title: "",
  company: "",
  location: "",
  remote: "On-site",
  type: "Full-time",
  category: "Backend",
  salaryMin: "",
  salaryMax: "",
  currency: "INR",
  tags: "",
  description: "",
  requirements: "",
};

export default function PostJob() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Job title is required.";
    if (!form.company.trim()) e.company = "Company is required.";
    if (!form.location.trim()) e.location = "Location is required.";
    if (!form.description.trim()) e.description = "Add a short description.";
    if (form.salaryMin && form.salaryMax && Number(form.salaryMin) > Number(form.salaryMax))
      e.salaryMax = "Max salary should be greater than min.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const job = postJob({
      title: form.title.trim(),
      company: form.company.trim(),
      location: form.location.trim(),
      remote: form.remote,
      type: form.type,
      category: form.category,
      salaryMin: Number(form.salaryMin) || 0,
      salaryMax: Number(form.salaryMax) || 0,
      currency: form.currency,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      description: form.description.trim(),
      requirements: form.requirements
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean),
    });
    setDone(job);
    setForm(empty);
  };

  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-10 sm:py-14">
      <p className="font-mono text-xs text-teal uppercase tracking-wide">New ticket</p>
      <h1 className="font-display text-3xl font-semibold mt-2">Post a role</h1>
      <p className="text-slate mt-2 text-sm">
        Your posting is saved to this browser and appears instantly in Browse and My postings.
      </p>

      {done && (
        <div className="mt-6 border border-teal/30 bg-teal/10 rounded-lg p-5">
          <p className="font-mono text-sm text-teal">
            ✓ Ticket #{done.ticketId} created
          </p>
          <p className="text-sm text-ink/80 mt-1">
            &ldquo;{done.title}&rdquo; is now live.{" "}
            <a href={`/jobs/${done.id}`} className="underline text-teal">
              View it
            </a>{" "}
            or{" "}
            <a href="/dashboard" className="underline text-teal">
              see all your postings
            </a>
            .
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Job title" error={errors.title}>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="input"
              placeholder="Backend Engineer — Java"
            />
          </Field>
          <Field label="Company" error={errors.company}>
            <input
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              className="input"
              placeholder="Your company"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Location" error={errors.location}>
            <input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="input"
              placeholder="Hyderabad, India"
            />
          </Field>
          <Field label="Work mode">
            <select
              value={form.remote}
              onChange={(e) => update("remote", e.target.value)}
              className="input"
            >
              <option>On-site</option>
              <option>Hybrid</option>
              <option>Remote</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Employment type">
            <select
              value={form.type}
              onChange={(e) => update("type", e.target.value)}
              className="input"
            >
              <option>Full-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>
          </Field>
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="input"
            >
              <option>Backend</option>
              <option>Frontend</option>
              <option>Full-Stack</option>
              <option>DevOps</option>
              <option>QA</option>
              <option>Data</option>
              <option>Mobile</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Salary min (₹/yr)">
            <input
              type="number"
              value={form.salaryMin}
              onChange={(e) => update("salaryMin", e.target.value)}
              className="input"
              placeholder="800000"
            />
          </Field>
          <Field label="Salary max (₹/yr)" error={errors.salaryMax}>
            <input
              type="number"
              value={form.salaryMax}
              onChange={(e) => update("salaryMax", e.target.value)}
              className="input"
              placeholder="1400000"
            />
          </Field>
        </div>

        <Field label="Tags (comma separated)">
          <input
            value={form.tags}
            onChange={(e) => update("tags", e.target.value)}
            className="input"
            placeholder="Java, Spring Boot, AWS"
          />
        </Field>

        <Field label="Description" error={errors.description}>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Requirements (one per line)">
          <textarea
            rows={4}
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            className="input"
            placeholder={"2+ years Java experience\nStrong REST API fundamentals"}
          />
        </Field>

        <button
          type="submit"
          className="font-mono text-sm px-4 py-2.5 rounded-md bg-ink text-paper hover:bg-teal transition-colors"
        >
          Publish role
        </button>
      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="font-mono text-[11px] uppercase text-slate">{label}</label>
      <div className="mt-1">{children}</div>
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
    </div>
  );
}
