import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { DestinationCard } from "@/components/site/DestinationCard";
import { api } from "@/lib/api/client";
import heroImg from "@/assets/dest-patagonia.jpg";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/destinations")({
  loader: () => api.getDestinations(),
  head: () => ({
    meta: [
      { title: "Destinations — Eventyura" },
      { name: "description", content: "Browse Eventyura's collection of editorially curated destinations across Europe, Asia, Africa, the Americas, and Oceania." },
      { property: "og:title", content: "Destinations — Eventyura" },
      { property: "og:description", content: "Editorially curated destinations across 60 countries." },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
  component: Page,
});

const REGIONS = ["All", "Europe", "Asia", "Africa", "Americas", "Oceania"] as const;

function Page() {
  const destinations = Route.useLoaderData();
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const list = useMemo(
    () => (region === "All" ? destinations : destinations.filter((d) => d.region === region)),
    [region, destinations],
  );
  return (
    <SiteLayout>
      <PageHero
        eyebrow="The atlas"
        title={<>Sixty countries, <span className="italic text-ember">one obsession</span>.</>}
        description="The places we know best — because we keep returning to them, season after season."
        image={heroImg}
      />
      <section className="container-luxe py-20">
        <div className="mb-12 flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                region === r
                  ? "border-ink bg-ink text-bone"
                  : "border-border text-foreground/70 hover:border-ember hover:text-ember"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, i) => (
            <DestinationCard key={d.slug} d={d} index={i} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}