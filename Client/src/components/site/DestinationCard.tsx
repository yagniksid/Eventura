import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import type { Destination } from "@/lib/types";

export function DestinationCard({ d, index = 0 }: { d: Destination; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link to="/destinations/$slug" params={{ slug: d.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
          <img
            src={d.image}
            alt={d.name}
            loading="lazy"
            width={1280}
            height={1600}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-bone/95 px-3 py-1 text-xs font-medium text-ink">
            <Star className="h-3 w-3 fill-ember text-ember" /> {d.rating}
          </div>
          <div className="absolute inset-x-5 bottom-5 text-bone">
            <p className="text-xs uppercase tracking-[0.18em] opacity-80">
              {d.country} · {d.region}
            </p>
            <h3 className="mt-1 font-display text-3xl font-medium">{d.name}</h3>
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <p className="text-sm text-muted-foreground">{d.tagline}</p>
          <p className="shrink-0 text-sm font-medium text-foreground">
            from ${d.priceFrom.toLocaleString()}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}