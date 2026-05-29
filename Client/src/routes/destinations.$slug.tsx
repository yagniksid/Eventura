import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { api } from "@/lib/api/client";
import { ArrowRight, Calendar, Clock, MapPin, Star } from "lucide-react";
import { DestinationCard } from "@/components/site/DestinationCard";

export const Route = createFileRoute("/destinations/$slug")({
  loader: async ({ params }) => {
    const [d, all] = await Promise.all([
      api.getDestinationBySlug(params.slug),
      api.getDestinations(),
    ]);
    if (!d) throw notFound();
    return { destination: d, allDestinations: all };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.destination;
    return {
      meta: [
        { title: `${d?.name ?? "Destination"} — Eventyura` },
        { name: "description", content: d?.tagline ?? "" },
        { property: "og:title", content: `${d?.name} — Eventyura` },
        { property: "og:description", content: d?.description ?? "" },
        { property: "og:image", content: d?.image ?? "" },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `/destinations/${d?.slug}` }],
    };
  },
  component: Page,
});

function Page() {
  const { destination: d, allDestinations } = Route.useLoaderData();
  const related = allDestinations
    .filter((x) => x.slug !== d.slug && x.region === d.region)
    .slice(0, 3);

  return (
    <SiteLayout>
      <section className="relative isolate min-h-[80svh] overflow-hidden bg-ink pt-32 text-bone">
        <img src={d.image} alt={d.name} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/40 to-ink" />
        <div className="container-luxe flex min-h-[60svh] flex-col justify-end pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
            <MapPin className="mr-1 inline h-3 w-3" /> {d.country}
          </p>
          <h1 className="mt-5 font-display text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.95]">
            {d.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-bone/85">{d.tagline}</p>
        </div>
      </section>

      <section className="container-luxe grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl">
            {d.description}
          </p>
          <h2 className="mt-16 font-display text-3xl font-medium">Signature moments</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {d.highlights.map((h: string) => (
              <li key={h} className="flex items-start gap-3 border-t border-border pt-4 text-base text-foreground">
                <span className="font-display text-ember">·</span> {h}
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-start rounded-md border border-border bg-card p-8 shadow-[var(--shadow-card)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">From</p>
          <p className="mt-2 font-display text-5xl font-medium text-foreground">${d.priceFrom.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">per traveller, twin share</p>

          <dl className="mt-8 space-y-4 text-sm">
            <div className="flex justify-between border-t border-border pt-4"><dt className="inline-flex items-center gap-2 text-muted-foreground"><Star className="h-4 w-4 text-ember" /> Rating</dt><dd>{d.rating} ({d.reviews.toLocaleString()})</dd></div>
            <div className="flex justify-between border-t border-border pt-4"><dt className="inline-flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" /> Best season</dt><dd>{d.bestSeason}</dd></div>
            <div className="flex justify-between border-t border-border pt-4"><dt className="inline-flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Duration</dt><dd>{d.duration}</dd></div>
          </dl>

          <Link to="/contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bone hover:bg-ember">
            Plan this journey <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="container-luxe pb-20">
          <h2 className="font-display text-3xl font-medium">Also in {d.region}</h2>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (<DestinationCard key={r.slug} d={r} index={i} />))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}