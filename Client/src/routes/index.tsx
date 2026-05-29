import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Compass, Sparkles, Heart, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-santorini.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { api } from "@/lib/api/client";
import { DestinationCard } from "@/components/site/DestinationCard";
import { HotelCard } from "@/components/site/HotelCard";
import { EventCard } from "@/components/site/EventCard";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [destinations, hotels, events] = await Promise.all([
      api.getDestinations(),
      api.getHotels(),
      api.getEvents(),
    ]);
    return {
      featuredDest: destinations.slice(0, 6),
      featuredHotels: hotels.slice(0, 3),
      featuredEvents: events.slice(0, 3),
    };
  },
  head: () => ({
    meta: [
      { title: "Eventyura — Editorially curated journeys" },
      {
        name: "description",
        content:
          "Eventyura designs slow, story-driven journeys across 60 countries — from hidden riads in Marrakech to overwater pavilions in the Maldives.",
      },
      { property: "og:title", content: "Eventyura — Editorially curated journeys" },
      {
        property: "og:description",
        content:
          "Editorially curated journeys, hotels, and rare experiences. Founded in Lisbon.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { featuredDest, featuredHotels, featuredEvents } = Route.useLoaderData();

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-bone">
        <img
          src={heroImg}
          alt="Sunset over the white cliffs of Santorini"
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/90" />
        <div className="container-luxe relative flex min-h-[100svh] flex-col justify-end pt-40 pb-24 md:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-ember"
          >
            Issue №26 — Spring 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-5xl font-display text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[0.96] text-balance"
          >
            Journeys that don't<span className="italic text-ember"> hurry.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-bone/85"
          >
            Eventyura is an editorial travel house designing slow, story-driven
            trips for travellers who notice the light. Sixty countries. One
            obsession.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/destinations"
              className="group inline-flex items-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-ember hover:text-bone"
            >
              Browse destinations
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-bone/90 underline-offset-4 hover:underline"
            >
              Read the journal
            </Link>
          </motion.div>

          {/* Bottom strip */}
          <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-bone/15 pt-8 text-bone/85 md:grid-cols-4">
            {[
              ["60+", "Countries"],
              ["240", "Curated stays"],
              ["4.9 ★", "Guest rating"],
              ["12 yrs", "On the road"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl font-medium">{n}</p>
                <p className="text-xs uppercase tracking-[0.18em] opacity-70">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="container-luxe py-28">
        <SectionHeading
          eyebrow="Destinations"
          title={
            <>
              The places we keep <span className="italic text-ember">returning</span> to.
            </>
          }
          description="Seven anchor destinations, each shaped by a decade of relationships with local guides, chefs, and hoteliers."
          action={
            <Link
              to="/destinations"
              className="hidden items-center gap-2 text-sm font-medium text-foreground hover:text-ember md:inline-flex"
            >
              View all 60 <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDest.map((d, i) => (
            <DestinationCard key={d.slug} d={d} index={i} />
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="bg-ink py-32 text-bone">
        <div className="container-luxe grid gap-16 md:grid-cols-[1fr_1.4fr] md:items-start">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
            Manifesto / 001
          </p>
          <div>
            <h2 className="font-display text-4xl font-medium leading-[1.05] text-balance md:text-6xl">
              We're allergic to the predictable. We design trips the way a
              novelist plots a chapter — with rhythm, with negative space, with
              <span className="italic text-ember"> one perfect detail</span> you'll
              talk about for years.
            </h2>
            <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
              {[
                { Icon: Compass, title: "Hand-drawn routes", body: "No copy-paste itineraries. Every journey is built around a single thread." },
                { Icon: Sparkles, title: "Singular access", body: "Tables that don't take reservations. Doors that stay closed to most." },
                { Icon: ShieldCheck, title: "On call, always", body: "A real human, your time zone, your trip. Sat phone if it comes to it." },
              ].map(({ Icon, title, body }) => (
                <div key={title}>
                  <Icon className="h-6 w-6 text-ember" />
                  <h3 className="mt-4 font-display text-2xl font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone/70">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOTELS */}
      <section className="container-luxe py-28">
        <SectionHeading
          eyebrow="Stays"
          title={
            <>
              Hotels we'd send our <span className="italic text-ember">mothers</span> to.
            </>
          }
          description="A tightly held collection of 240 properties — each visited, slept-in, argued with, and re-visited."
          action={
            <Link
              to="/hotels"
              className="hidden items-center gap-2 text-sm font-medium text-foreground hover:text-ember md:inline-flex"
            >
              Explore stays <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredHotels.map((h, i) => (
            <HotelCard key={h.slug} h={h} index={i} />
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-secondary/40 py-28">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Rare events"
            title={
              <>
                Moments you can't <span className="italic text-ember">re-book.</span>
              </>
            }
            description="From a private balloon launch over Cappadocia to a silent week in a Kyoto monastery — small dates, smaller windows."
          />
          <div className="mt-14 flex flex-col">
            {featuredEvents.map((e, i) => (
              <EventCard key={e.slug} e={e} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-bone"
            >
              All upcoming events <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="container-luxe py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Heart className="mx-auto h-6 w-6 text-ember" />
          <blockquote className="mt-8 font-display text-3xl font-medium leading-tight text-balance text-foreground md:text-5xl">
            "Eventyura didn't plan our trip — they wrote it. We came back
            different people, and we keep going back."
          </blockquote>
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Helena R. · Architect · Copenhagen
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container-luxe pb-32">
        <div className="overflow-hidden rounded-lg bg-ink p-12 text-bone md:p-20">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
                Concierge
              </p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-balance md:text-6xl">
                Tell us a little. We'll design the rest.
              </h2>
              <p className="mt-5 text-base text-bone/80 md:text-lg">
                A 15-minute call with a real planner, no obligation. We reply
                within one working day.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-bone transition hover:bg-bone hover:text-ink"
            >
              Start a journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
