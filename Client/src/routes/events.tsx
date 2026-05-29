import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { EventCard } from "@/components/site/EventCard";
import { api } from "@/lib/api/client";
import heroImg from "@/assets/event-cappadocia.jpg";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/events")({
  loader: () => api.getEvents(),
  head: () => ({
    meta: [
      { title: "Events — Eventyura" },
      { name: "description", content: "Rare, time-bound experiences: festivals, balloon launches, harvest weeks, monastery retreats. Small dates, smaller windows." },
      { property: "og:title", content: "Events — Eventyura" },
      { property: "og:description", content: "Rare, time-bound experiences across the calendar year." },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: Page,
});

const CATS = ["All", "Festival", "Adventure", "Culinary", "Cultural", "Wellness"] as const;

function Page() {
  const events = Route.useLoaderData();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = useMemo(
    () => (cat === "All" ? events : events.filter((e) => e.category === cat)),
    [cat, events],
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Rare events"
        title={<>Moments you can't <span className="italic text-ember">re-book</span>.</>}
        description="A live calendar of one-off experiences. When they're gone, they're gone."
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
        <div className="flex flex-col">
          {list.map((e, i) => (<EventCard key={e.slug} e={e} index={i} />))}
        </div>
      </section>
    </SiteLayout>
  );
}