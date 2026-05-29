import maldives from "@/assets/dest-maldives.jpg";
import kyoto from "@/assets/dest-kyoto.jpg";
import marrakech from "@/assets/dest-marrakech.jpg";
import patagonia from "@/assets/dest-patagonia.jpg";
import iceland from "@/assets/dest-iceland.jpg";
import bali from "@/assets/dest-bali.jpg";
import santorini from "@/assets/hero-santorini.jpg";
import type { Destination } from "@/lib/types";

export type { Destination };

export const destinations: Destination[] = [
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    image: santorini,
    tagline: "Whitewashed cliffs over the Aegean",
    description:
      "Catch the Mediterranean's most famous sunset from Oia's caldera-edge terraces. Sail volcanic coves, sip Assyrtiko at cliffside wineries, and sleep in cave-cut suites carved into the rim.",
    priceFrom: 1890,
    rating: 4.9,
    reviews: 2384,
    highlights: ["Caldera sailing", "Oia sunset", "Akrotiri ruins", "Vineyard tasting"],
    bestSeason: "May – October",
    duration: "5 – 8 nights",
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Republic of Maldives",
    region: "Asia",
    image: maldives,
    tagline: "Overwater living, glass-clear lagoons",
    description:
      "Private atolls, barefoot luxury, and reef ecosystems just steps from your villa deck. Snorkel with manta rays, dine on submerged platforms, and stargaze without a soul in sight.",
    priceFrom: 3450,
    rating: 4.95,
    reviews: 1980,
    highlights: ["Overwater villa", "Manta diving", "Sandbank picnic", "Underwater dining"],
    bestSeason: "November – April",
    duration: "5 – 10 nights",
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    image: kyoto,
    tagline: "Imperial Japan, framed in cherry blossom",
    description:
      "Wander 1,000-year-old temples in Higashiyama at dawn, drift the bamboo grove of Arashiyama, and dine kaiseki in a centuries-old machiya townhouse run by a single chef.",
    priceFrom: 2280,
    rating: 4.88,
    reviews: 3120,
    highlights: ["Geisha district", "Arashiyama bamboo", "Tea ceremony", "Sakura season"],
    bestSeason: "March – May, October",
    duration: "6 – 9 nights",
  },
  {
    slug: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    region: "Africa",
    image: marrakech,
    tagline: "Red city of lantern-lit medinas",
    description:
      "Lose yourself in souks of saffron and silver, retreat to a hidden riad, and ride 4x4s into the Atlas mountains for Berber lunches under nomad tents.",
    priceFrom: 1450,
    rating: 4.82,
    reviews: 1640,
    highlights: ["Medina souks", "Jardin Majorelle", "Atlas day trip", "Hammam ritual"],
    bestSeason: "October – April",
    duration: "4 – 7 nights",
  },
  {
    slug: "patagonia",
    name: "Patagonia",
    country: "Chile & Argentina",
    region: "Americas",
    image: patagonia,
    tagline: "End-of-the-world peaks and glacier lakes",
    description:
      "Trek the W-circuit through Torres del Paine, witness Perito Moreno calve into icy turquoise, and sleep in geodesic eco-domes beneath the Southern Cross.",
    priceFrom: 3120,
    rating: 4.92,
    reviews: 940,
    highlights: ["Torres del Paine", "Perito Moreno", "Eco-dome stay", "Guanaco wildlife"],
    bestSeason: "November – March",
    duration: "8 – 12 nights",
  },
  {
    slug: "iceland",
    name: "Iceland",
    country: "Iceland",
    region: "Europe",
    image: iceland,
    tagline: "Aurora, geysers, and black-sand coasts",
    description:
      "Chase the northern lights from a glass-roof lodge in Þingvellir, soak in remote geothermal pools, and explore ice caves carved beneath Vatnajökull glacier.",
    priceFrom: 2750,
    rating: 4.9,
    reviews: 1810,
    highlights: ["Aurora hunting", "Ice caves", "Geothermal pools", "Glacier hike"],
    bestSeason: "September – March",
    duration: "6 – 9 nights",
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    image: bali,
    tagline: "Emerald rice fields and temple mornings",
    description:
      "Wake to mist over Ubud's terraces, learn to surf at Uluwatu, and end days with offerings at sea-cliff temples beside a vegan-tasting menu.",
    priceFrom: 1280,
    rating: 4.85,
    reviews: 2740,
    highlights: ["Ubud terraces", "Uluwatu surf", "Temple sunrise", "Jungle spa"],
    bestSeason: "April – October",
    duration: "7 – 12 nights",
  },
];

export const findDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);