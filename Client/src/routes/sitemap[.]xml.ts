import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { api } from "@/lib/api/client";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const [destinations, hotels, events] = await Promise.all([
          api.getDestinations(),
          api.getHotels(),
          api.getEvents(),
        ]);
        const paths = [
          "/", "/destinations", "/hotels", "/events", "/about", "/contact",
          ...destinations.map((d) => `/destinations/${d.slug}`),
          ...hotels.map((h) => `/hotels/${h.slug}`),
          ...events.map((e) => `/events/${e.slug}`),
        ];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...paths.map((p) => `  <url><loc>${BASE_URL}${p}</loc></url>`),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});