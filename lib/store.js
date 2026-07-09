"use client";

import { seedJobs } from "./seedJobs";

const JOBS_KEY = "jobboard:jobs";
const APPS_KEY = "jobboard:applications";
const SAVED_KEY = "jobboard:saved";

function read(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** All jobs = seed jobs + anything posted locally by the user. */
export function getAllJobs() {
  const posted = read(JOBS_KEY, []);
  return [...posted, ...seedJobs];
}

export function getJobById(id) {
  return getAllJobs().find((j) => j.id === id) || null;
}

export function nextTicketId(jobs) {
  const nums = jobs
    .map((j) => parseInt((j.ticketId || "").replace("JOB-", ""), 10))
    .filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 0;
  return `JOB-${String(max + 1).padStart(3, "0")}`;
}

export function postJob(job) {
  const posted = read(JOBS_KEY, []);
  const all = getAllJobs();
  const newJob = {
    ...job,
    id: `local-${Date.now()}`,
    ticketId: nextTicketId(all),
    postedAt: new Date().toISOString().slice(0, 10),
    status: "OPEN",
  };
  const updated = [newJob, ...posted];
  write(JOBS_KEY, updated);
  return newJob;
}

export function closeJob(id) {
  const posted = read(JOBS_KEY, []);
  const updated = posted.map((j) =>
    j.id === id ? { ...j, status: j.status === "OPEN" ? "CLOSED" : "OPEN" } : j
  );
  write(JOBS_KEY, updated);
}

export function getMyPostedJobs() {
  return read(JOBS_KEY, []);
}

/** Applications */
export function getAllApplications() {
  return read(APPS_KEY, []);
}

export function getApplicationsForJob(jobId) {
  return getAllApplications().filter((a) => a.jobId === jobId);
}

export function hasApplied(jobId, email) {
  return getAllApplications().some(
    (a) => a.jobId === jobId && a.email.toLowerCase() === email.toLowerCase()
  );
}

export function submitApplication(app) {
  const all = getAllApplications();
  const newApp = {
    ...app,
    id: `app-${Date.now()}`,
    appliedAt: new Date().toISOString(),
    status: "SUBMITTED",
  };
  write(APPS_KEY, [newApp, ...all]);
  return newApp;
}

/** Saved / bookmarked jobs */
export function getSavedIds() {
  return read(SAVED_KEY, []);
}

export function toggleSaved(jobId) {
  const saved = getSavedIds();
  const updated = saved.includes(jobId)
    ? saved.filter((id) => id !== jobId)
    : [...saved, jobId];
  write(SAVED_KEY, updated);
  return updated;
}
