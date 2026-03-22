const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export type Member = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
};

export type MemberSummary = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  activeMembership: {
    id: string;
    planName: string;
    startDate: string;
    endDate: string;
  } | null;
  lastCheckIn: string | null;
  checkInCount30Days: number;
};

export type Plan = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  durationDays: number;
};

export type Membership = {
  id: string;
  memberId: string;
  planId: string;
  startDate: string;
  endDate: string;
  status: string;
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, options);
  const data = await res.json();
  if (!data.success) throw new Error(data.message ?? "Request failed");
  return data.responseObject as T;
}

export const api = {
  members: {
    list: (q?: string) =>
      request<Member[]>(`/members${q ? `?q=${encodeURIComponent(q)}` : ""}`),
    get: (id: string) => request<MemberSummary>(`/members/${id}`),
    create: (body: { name: string; email: string; phone?: string }) =>
      request<Member>("/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
  },
  plans: {
    list: () => request<Plan[]>("/plans"),
  },
  memberships: {
    assign: (body: { memberId: string; planId: string; startDate: string }) =>
      request<Membership>("/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    cancel: (id: string) =>
      request<null>(`/memberships/${id}`, { method: "DELETE" }),
  },
  checkIns: {
    create: (memberId: string) =>
      request<{ id: string }>("/check-ins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId }),
      }),
  },
};
