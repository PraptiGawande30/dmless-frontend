import { Job, Candidate, Recruiter } from "./types";

const RECRUITERS_KEY = "dmless_recruiters";
const CURRENT_USER_KEY = "dmless_current_user";
const JOBS_KEY = "dmless_jobs";
const CANDIDATES_KEY = "dmless_candidates";

export function getRecruiters(): Recruiter[] {
  return JSON.parse(localStorage.getItem(RECRUITERS_KEY) || "[]");
}

export function saveRecruiter(recruiter: Recruiter) {
  const recruiters = getRecruiters();
  recruiters.push(recruiter);
  localStorage.setItem(RECRUITERS_KEY, JSON.stringify(recruiters));
}

export function findRecruiter(email: string, password: string): Recruiter | undefined {
  return getRecruiters().find((r) => r.email === email && r.password === password);
}

export function setCurrentUser(recruiter: Recruiter) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(recruiter));
}

export function getCurrentUser(): Recruiter | null {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getJobs(): Job[] {
  return JSON.parse(localStorage.getItem(JOBS_KEY) || "[]");
}

export function getJobsByRecruiter(email: string): Job[] {
  return getJobs().filter((j) => j.recruiterEmail === email);
}

export function getJobById(jobId: string): Job | undefined {
  return getJobs().find((j) => j.id === jobId);
}

export function saveJob(job: Job) {
  const jobs = getJobs();
  jobs.push(job);
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}

export function getCandidates(): Candidate[] {
  return JSON.parse(localStorage.getItem(CANDIDATES_KEY) || "[]");
}

export function getCandidatesByJob(jobId: string): Candidate[] {
  return getCandidates().filter((c) => c.jobId === jobId);
}

export function getCandidatesByRecruiter(email: string): Candidate[] {
  const jobs = getJobsByRecruiter(email);
  const jobIds = new Set(jobs.map((j) => j.id));
  return getCandidates().filter((c) => jobIds.has(c.jobId));
}

export function saveCandidate(candidate: Candidate) {
  const candidates = getCandidates();
  candidates.push(candidate);
  localStorage.setItem(CANDIDATES_KEY, JSON.stringify(candidates));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
