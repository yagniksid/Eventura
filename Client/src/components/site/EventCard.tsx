import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import type { EventItem } from "@/lib/types";

export function EventCard({ e, index = 0 }: { e: EventItem; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group grid grid-cols-1 gap-6 border-b border-border pb-10 md:grid-cols-[1.1fr_1fr] md:gap-10"
    >
      <Link
        to="/events/$slug"
        params={{ slug: e.slug }}
        className="relative block aspect-[5/4] overflow-hidden rounded-md bg-muted md:aspect-auto"
      >
        <img
          src={e.image}
          alt={e.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">
          {e.category}
        </p>
        <h3 className="mt-3 font-display text-3xl font-medium leading-[1.1] text-foreground md:text-4xl">
          <Link to="/events/$slug" params={{ slug: e.slug }} className="hover:text-ember">
            {e.title}
          </Link>
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{e.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" /> {e.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {e.location}
          </span>
          <span>·</span>
          <span>
            from <span className="font-medium text-foreground">${e.price.toLocaleString()}</span>
          </span>
          <span>·</span>
          <span className="text-ember">{e.spotsLeft} spots left</span>
        </div>
      </div>
    </motion.article>
  );
}