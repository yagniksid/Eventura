import h1 from "@/assets/hotel-1.jpg";
import h2 from "@/assets/hotel-2.jpg";
import h3 from "@/assets/hotel-3.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import bali from "@/assets/dest-bali.jpg";
import santorini from "@/assets/hero-santorini.jpg";
import type { Hotel } from "@/lib/types";

export type { Hotel };

export const hotels: Hotel[] = [
  {
    slug: "azure-pavilion",
    name: "Azure Pavilion",
    city: "Malé Atoll",
    country: "Maldives",
    image: maldives,
    tagline: "Glass-floor villas on a private lagoon",
    description:
      "Twelve overwater pavilions accessible only by speedboat, each with a private plunge pool and a personal butler trained at the Ritz Paris.",
    pricePerNight: 1840,
    rating: 4.97,
    reviews: 312,
    amenities: ["Private pool", "Butler service", "Snorkel reef", "Spa"],
    category: "Resort",
  },
  {
    slug: "casa-del-mar",
    name: "Casa del Mar",
    city: "Oia",
    country: "Greece",
    image: santorini,
    tagline: "Cave-cut suites above the caldera",
    description:
      "Hand-carved Cycladic suites with private terraces facing the volcanic rim. Breakfast arrives by tray, hung on a rope from the suite above.",
    pricePerNight: 920,
    rating: 4.94,
    reviews: 488,
    amenities: ["Caldera view", "Infinity pool", "Wine cellar", "Spa"],
    category: "Boutique",
  },
  {
    slug: "the-pacific-house",
    name: "The Pacific House",
    city: "Big Sur",
    country: "United States",
    image: h1,
    tagline: "Modernist refuge on the cliff edge",
    description:
      "A six-suite Brutalist retreat by architect Tadao Ando, perched on a basalt promontory above the Pacific. Floor-to-ceiling glass, in-room fireplaces.",
    pricePerNight: 1450,
    rating: 4.91,
    reviews: 226,
    amenities: ["Ocean view", "Fireplace", "Cliff sauna", "Tasting menu"],
    category: "Boutique",
  },
  {
    slug: "riad-noor",
    name: "Riad Noor",
    city: "Marrakech",
    country: "Morocco",
    image: h2,
    tagline: "Hidden courtyard riad in the medina",
    description:
      "A converted 18th-century merchant's house with seven suites around a tiled courtyard, hammam by appointment, and rooftop dining beneath the Koutoubia.",
    pricePerNight: 410,
    rating: 4.88,
    reviews: 612,
    amenities: ["Hammam", "Rooftop dining", "Plunge pool", "Concierge"],
    category: "Riad",
  },
  {
    slug: "alpine-firhaus",
    name: "Alpine Firhaus",
    city: "Verbier",
    country: "Switzerland",
    image: h3,
    tagline: "Ski-in chalet with private piste access",
    description:
      "A reclaimed-timber chalet sleeping ten, with cinema room, wine cave, and an outdoor onsen overlooking the Grand Combin massif.",
    pricePerNight: 2480,
    rating: 4.96,
    reviews: 184,
    amenities: ["Ski-in/out", "Onsen", "Private chef", "Cinema"],
    category: "Chalet",
  },
  {
    slug: "villa-uluwatu",
    name: "Villa Uluwatu",
    city: "Bali",
    country: "Indonesia",
    image: bali,
    tagline: "Cliff villa above a hidden surf break",
    description:
      "Six-bedroom modernist villa carved into limestone above Padang Padang, with infinity pool, surf concierge, and resident yoga master.",
    pricePerNight: 1680,
    rating: 4.92,
    reviews: 268,
    amenities: ["Infinity pool", "Surf concierge", "Yoga pavilion", "Chef"],
    category: "Villa",
  },
];

export const findHotel = (slug: string) => hotels.find((h) => h.slug === slug);