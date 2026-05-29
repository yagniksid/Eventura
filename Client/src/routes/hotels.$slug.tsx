import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { api } from "@/lib/api/client";
import { ArrowRight, MapPin, Star } from "lucide-react";

export const Route = createFileRoute("/hotels/$slug")({
  loader: async ({ params }) => {
    const h = await api.getHotelBySlug(params.slug);
    if (!h) throw notFound();
    return h;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Hotel"} — Eventyura` },
      { name: "description", content: loaderData?.tagline ?? "" },
      { property: "og:title", content: `${loaderData?.name} — Eventyura` },
      { property: "og:description", content: loaderData?.description ?? "" },
      { property: "og:image", content: loaderData?.image ?? "" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: `/hotels/${loaderData?.slug}` }],
  }),
  component: Page,
});

function Page() {
  const h = Route.useLoaderData();
  return (
    <SiteLayout>
      <section className="relative isolate min-h-[70svh] overflow-hidden bg-ink pt-32 text-bone">
        <img src={h.image} alt={h.name} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/20 to-ink" />
        <div className="container-luxe flex min-h-[55svh] flex-col justify-end pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">{h.category}</p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.95]">{h.name}</h1>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-bone/80"><MapPin className="h-4 w-4" /> {h.city}, {h.country}</p>
        </div>
      </section>
      <section className="container-luxe grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl">{h.description}</p>
          <h2 className="mt-14 font-display text-3xl font-medium">Amenities</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {h.amenities.map((a: string) => (
              <li key={a} className="border-t border-border pt-4 text-sm">{a}</li>
            ))}
          </ul>
        </div>
        <aside className="self-start rounded-md border border-border bg-card p-8 shadow-[var(--shadow-card)]">
          <p className="font-display text-5xl font-medium text-foreground">${h.pricePerNight.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">per night, taxes included</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm"><Star className="h-4 w-4 fill-ember text-ember" /> {h.rating} <span className="text-muted-foreground">({h.reviews} reviews)</span></p>
          <Link to="/contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bone hover:bg-ember">
            Reserve via concierge <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </section>
    </SiteLayout>
  );
}