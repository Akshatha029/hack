const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export type WorkerSummary = {
  id: string;
  name: string;
  profession: string;
  location: string;
  rating: number;
  totalJobs: number;
};

export type Job = {
  id: string;
  client: string;
  service: string;
  category: string;
  city: string;
  amount: number;
  status: "pending" | "completed" | "in-progress";
  rating?: number;
  createdAt: number;
};

export type JoinRequestRow = {
  id: string;
  created_at: number;
  full_name: string;
  phone: string;
  city: string;
  profession: string;
  experience_years: number;
  about: string;
};

const getJson = async <T,>(path: string): Promise<T> => {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const body = await res.json();
  return body.data as T;
};

export const api = {
  getWorkers: (q?: string) => getJson<WorkerSummary[]>(`/workers${q ? `?q=${encodeURIComponent(q)}` : ""}`),
  getJobs: (q?: string) => getJson<Job[]>(`/dashboard/jobs${q ? `?q=${encodeURIComponent(q)}` : ""}`),
  addJob: async (payload: Pick<Job, "service" | "category" | "city" | "amount">) => {
    const res = await fetch(`${API_BASE}/dashboard/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Failed to add job: ${res.status}`);
    const body = await res.json();
    return body.data as Job;
  },
  submitReview: async (payload: { workerId: string; rating: number; text: string }) => {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Failed to submit review: ${res.status}`);
    const body = await res.json();
    return body.data as { hash: string };
  },
  submitJoinRequest: async (
    payload: Pick<JoinRequestRow, "full_name" | "phone" | "city" | "profession" | "experience_years" | "about">,
  ) => {
    const res = await fetch(`${API_BASE}/join-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { data?: JoinRequestRow; error?: string };
    if (!res.ok) throw new Error(body.error ?? `Failed to save: ${res.status}`);
    return body.data as JoinRequestRow;
  },
};
