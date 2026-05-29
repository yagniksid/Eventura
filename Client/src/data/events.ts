import festival from "@/assets/event-festival.jpg";
import cappadocia from "@/assets/event-cappadocia.jpg";
import wine from "@/assets/event-wine.jpg";
import iceland from "@/assets/dest-iceland.jpg";
import kyoto from "@/assets/dest-kyoto.jpg";
import type { EventItem } from "@/lib/types";

export type { EventItem };

export const events: EventItem[] = [
  {
    slug: "lumiere-festival",
    title: "Lumière Music Festival",
    location: "Lisbon, Portugal",
    image: festival,
    category: "Festival",
    date: "Jun 14 – 16, 2026",
    isoDate: "2026-06-14",
    description:
      "Three nights of analog electronic music on the Tagus waterfront. Curated by Resident Advisor with stages designed by Es Devlin.",
    price: 320,
    spotsLeft: 84,
  },
  {
    slug: "cappadocia-balloons",
    title: "Cappadocia Balloon Sunrise",
    location: "Göreme, Turkey",
    image: cappadocia,
    category: "Adventure",
    date: "Year-round, daily",
    isoDate: "2026-05-01",
    description:
      "Lift off at first light over fairy chimneys. Includes private basket, sparkling toast at altitude, and breakfast at a 9th-century cave hotel.",
    price: 480,
    spotsLeft: 12,
  },
  {
    slug: "tuscany-wine-week",
    title: "Tuscany Harvest Week",
    location: "Chianti, Italy",
    image: wine,
    category: "Culinary",
    date: "Sep 7 – 13, 2026",
    isoDate: "2026-09-07",
    description:
      "Six days inside Tuscany's most secretive cellars, vine-to-glass with the winemakers themselves. Farmhouse stay, foraged dinners, truffle hunt.",
    price: 4200,
    spotsLeft: 6,
  },
  {
    slug: "iceland-aurora-week",
    title: "Aurora Hunting Week",
    location: "Þingvellir, Iceland",
    image: iceland,
    category: "Adventure",
    date: "Feb 3 – 9, 2026",
    isoDate: "2026-02-03",
    description:
      "Seven nights tracking the aurora with an astronomer guide. Glass-roof cabin, ice cave expedition, and a midnight geothermal soak.",
    price: 5400,
    spotsLeft: 9,
  },
  {
    slug: "kyoto-zen-retreat",
    title: "Kyoto Zen Immersion",
    location: "Higashiyama, Japan",
    image: kyoto,
    category: "Wellness",
    date: "Apr 2 – 7, 2026",
    isoDate: "2026-04-02",
    description:
      "Five-day silent practice inside a working Rinzai monastery, ceremonial tea with the abbot, dawn meditations in the moss garden.",
    price: 2980,
    spotsLeft: 14,
  },
];

export const findEvent = (slug: string) => events.find((e) => e.slug === slug);