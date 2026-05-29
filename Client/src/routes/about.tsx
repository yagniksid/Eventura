import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/dest-kyoto.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Journal — Eventyura" },
      { name: "description", content: "Eventyura is an editorial travel house founded in Lisbon in 2014, designing slow, story-driven trips across 60 countries." },
      { property: "og:title", content: "Journal — Eventyura" },
      { property: "og:description", content: "Editorial travel house. Founded in Lisbon, 2014." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our story"
        title={<>Founded in <span className="italic text-ember">Lisbon</span>, 2014.</>}
        description="A studio of twelve former editors, photographers, and chefs designing the kind of trips we'd want to take ourselves."
        image={heroImg}
      />
      <section className="container-luxe grid gap-16 py-20 lg:grid-cols-[1fr_2fr]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">On the record</p>
        <div className="space-y-8 font-display text-xl leading-relaxed text-foreground md:text-2xl">
          <p>We started Eventyura after a decade of writing for travel magazines that no longer exist. We wanted to design trips the way an editor builds an issue — with point of view, restraint, and one perfect detail per page.</p>
          <p>Today we work with a tight network of 240 properties, 180 local guides, and a sat-phone-equipped concierge desk in three time zones. We've never run a paid ad. We probably never will.</p>
          <p className="text-ember italic">— Marta &amp; Tomás, co-founders</p>
        </div>
      </section>
    </SiteLayout>
  );
}