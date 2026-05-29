import {
  enrichDestinations,
  enrichEvents,
  enrichHotels,
} from "@/lib/api/enrich";
import type { Destination, EventItem, Hotel } from "@/lib/types";

function getApiBase(): string {
  const fromEnv = import.meta.env.VITE_API_URL;
  if (fromEnv) return fromEnv;
  // SSR / sitemap: Vite proxy does not apply — call API directly
  if (import.meta.env.SSR) return "http://localhost:3001";
  return "";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBase()}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Request failed: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  getDestinations: () =>
    request<Destination[]>("/api/destinations").then(enrichDestinations),

  getDestinationBySlug: (slug: string) =>
    request<Destination>(`/api/destinations/${slug}`).then((d) =>
      enrichDestinations([d])[0],
    ),

  getHotels: () => request<Hotel[]>("/api/hotels").then(enrichHotels),

  getHotelBySlug: (slug: string) =>
    request<Hotel>(`/api/hotels/${slug}`).then((h) => enrichHotels([h])[0]),

  getEvents: () => request<EventItem[]>("/api/events").then(enrichEvents),

  getEventBySlug: (slug: string) =>
    request<EventItem>(`/api/events/${slug}`).then((e) => enrichEvents([e])[0]),

  submitInquiry: (body: {
    name: string;
    email: string;
    destination?: string;
    message: string;
  }) =>
    request<{ ok: true; id: string }>("/api/inquiries", {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
