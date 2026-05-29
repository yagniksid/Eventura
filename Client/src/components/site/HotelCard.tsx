import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Star, MapPin } from "lucide-react";
import type { Hotel } from "@/lib/types";

export function HotelCard({ h, index = 0 }: { h: Hotel; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-md bg-card shadow-[var(--shadow-card)]"
    >
      <Link to="/hotels/$slug" params={{ slug: h.slug }} className="block">
        <div className="relative aspect-[16/11] overflow-hidden">
          <img
            src={h.image}
            alt={h.name}
            loading="lazy"
            width={1280}
            height={880}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-bone/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
            {h.category}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> {h.city}, {h.country}
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight text-foreground">
            {h.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{h.tagline}</p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm font-medium">
              <Star className="h-3.5 w-3.5 fill-ember text-ember" /> {h.rating}
              <span className="text-muted-foreground">({h.reviews})</span>
            </div>
            <p className="text-sm">
              <span className="font-display text-xl font-medium text-foreground">
                ${h.pricePerNight.toLocaleString()}
              </span>
              <span className="text-muted-foreground"> / night</span>
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}