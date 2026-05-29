import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { HotelCard } from "@/components/site/HotelCard";
import { api } from "@/lib/api/client";
import heroImg from "@/assets/hotel-1.jpg";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/hotels")({
  loader: () => api.getHotels(),
  head: () => ({
    meta: [
      { title: "Hotels — Eventyura" },
      { name: "description", content: "A tightly curated collection of boutique hotels, riads, villas, and chalets — each visited, slept-in, and vetted by Eventyura's editors." },
      { property: "og:title", content: "Hotels — Eventyura" },
      { property: "og:description", content: "Boutique hotels, riads, chalets, and villas — each personally vetted." },
      { property: "og:url", content: "/hotels" },
    ],
    links: [{ rel: "canonical", href: "/hotels" }],
  }),
  component: Page,
});

const CATS = ["All", "Resort", "Boutique", "Chalet", "Riad", "Villa"] as const;

function Page() {
  const hotels = Route.useLoaderData();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = useMemo(
    () => (cat === "All" ? hotels : hotels.filter((h) => h.category === cat)),
    [cat, hotels],
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Stays"
        title={<>Hotels we'd send our <span className="italic text-ember">mothers</span> to.</>}
        description="Two hundred and forty properties across six continents. None paid to be here."
        image={heroImg}
      />
      <section className="container-luxe py-20">
        <div className="mb-12 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                cat === c ? "border-ink bg-ink text-bone" : "border-border text-foreground/70 hover:border-ember hover:text-ember"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {list.map((h, i) => (<HotelCard key={h.slug} h={h} index={i} />))}
        </div>
      </section>
    </SiteLayout>
  );
}