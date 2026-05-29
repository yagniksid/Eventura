import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { api } from "@/lib/api/client";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

export const Route = createFileRoute("/events/$slug")({
  loader: async ({ params }) => {
    const e = await api.getEventBySlug(params.slug);
    if (!e) throw notFound();
    return e;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Event"} — Eventyura` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: `${loaderData?.title} — Eventyura` },
      { property: "og:description", content: loaderData?.description ?? "" },
      { property: "og:image", content: loaderData?.image ?? "" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: `/events/${loaderData?.slug}` }],
  }),
  component: Page,
});

function Page() {
  const e = Route.useLoaderData();
  return (
    <SiteLayout>
      <section className="relative isolate min-h-[70svh] overflow-hidden bg-ink pt-32 text-bone">
        <img src={e.image} alt={e.title} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 to-ink" />
        <div className="container-luxe flex min-h-[55svh] flex-col justify-end pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">{e.category}</p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.95]">{e.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-bone/85">
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {e.date}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {e.location}</span>
          </p>
        </div>
      </section>
      <section className="container-luxe grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr]">
        <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl">{e.description}</p>
        <aside className="self-start rounded-md border border-border bg-card p-8 shadow-[var(--shadow-card)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">From</p>
          <p className="mt-2 font-display text-5xl font-medium text-foreground">${e.price.toLocaleString()}</p>
          <p className="mt-2 text-sm text-ember">Only {e.spotsLeft} spots remaining</p>
          <Link to="/contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bone hover:bg-ember">
            Reserve a spot <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </section>
    </SiteLayout>
  );
}