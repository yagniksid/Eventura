import { destinations as localDestinations } from "@/data/destinations";
import { events as localEvents } from "@/data/events";
import { hotels as localHotels } from "@/data/hotels";
import type { Destination, EventItem, Hotel } from "@/lib/types";

function mergeImages<T extends { slug: string; image: string }>(
  remote: T[],
  local: T[],
): T[] {
  return remote.map((item) => {
    const match = local.find((l) => l.slug === item.slug);
    return match?.image ? { ...item, image: match.image } : item;
  });
}

export function enrichDestinations(items: Destination[]): Destination[] {
  return mergeImages(items, localDestinations);
}

export function enrichHotels(items: Hotel[]): Hotel[] {
  return mergeImages(items, localHotels);
}

export function enrichEvents(items: EventItem[]): EventItem[] {
  return mergeImages(items, localEvents);
}
