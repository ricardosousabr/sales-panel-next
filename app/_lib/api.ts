const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

export type Status = 'AVAILABLE' | 'RESERVED' | 'SOLD';

export interface UnitDTO {
  id: string;
  floor: number;
  unitLetter: string;
  status: Status;
  price: number;
  area: number;
  buyer: string | null;
}

export interface MetricsDTO {
  sold: number;
  available: number;
  reserved: number;
  revenue: number;
}

export interface RecentSaleDTO {
  unitId: string;
  buyer: string;
  price: number;
  soldAt: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export const api = {
  units: {
    list: () => request<UnitDTO[]>('/api/units'),
    sell: (id: string, buyer: string) =>
      request<UnitDTO>(`/api/units/${id}/sell`, {
        method: 'POST',
        body: JSON.stringify({ buyer }),
      }),
    release: (id: string) => request<UnitDTO>(`/api/units/${id}/release`, { method: 'POST' }),
    cancel: (id: string) => request<UnitDTO>(`/api/units/${id}/cancel`, { method: 'POST' }),
  },
  dashboard: {
    metrics: () => request<MetricsDTO>('/api/dashboard/metrics'),
    recentSales: () => request<RecentSaleDTO[]>('/api/dashboard/recent-sales'),
  },
};
