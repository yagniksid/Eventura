import { destinations as staticDestinations } from "../data/destinations.js";
import { events as staticEvents } from "../data/events.js";
import { hotels as staticHotels } from "../data/hotels.js";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase.js";
function mapDestination(row) {
    return {
        slug: row.slug,
        name: row.name,
        country: row.country,
        region: row.region,
        image: row.image,
        tagline: row.tagline,
        description: row.description,
        priceFrom: row.price_from,
        rating: Number(row.rating),
        reviews: row.reviews,
        highlights: row.highlights ?? [],
        bestSeason: row.best_season,
        duration: row.duration,
    };
}
function mapHotel(row) {
    return {
        slug: row.slug,
        name: row.name,
        city: row.city,
        country: row.country,
        image: row.image,
        tagline: row.tagline,
        description: row.description,
        pricePerNight: row.price_per_night,
        rating: Number(row.rating),
        reviews: row.reviews,
        amenities: row.amenities ?? [],
        category: row.category,
    };
}
function mapEvent(row) {
    return {
        slug: row.slug,
        title: row.title,
        location: row.location,
        image: row.image,
        category: row.category,
        date: row.date,
        isoDate: row.iso_date,
        description: row.description,
        price: row.price,
        spotsLeft: row.spots_left,
    };
}
function destinationToRow(d) {
    return {
        slug: d.slug,
        name: d.name,
        country: d.country,
        region: d.region,
        image: d.image || d.slug,
        tagline: d.tagline,
        description: d.description,
        price_from: d.priceFrom,
        rating: d.rating,
        reviews: d.reviews,
        highlights: d.highlights,
        best_season: d.bestSeason,
        duration: d.duration,
    };
}
function hotelToRow(h) {
    return {
        slug: h.slug,
        name: h.name,
        city: h.city,
        country: h.country,
        image: h.image || h.slug,
        tagline: h.tagline,
        description: h.description,
        price_per_night: h.pricePerNight,
        rating: h.rating,
        reviews: h.reviews,
        amenities: h.amenities,
        category: h.category,
    };
}
function eventToRow(e) {
    return {
        slug: e.slug,
        title: e.title,
        location: e.location,
        image: e.image || e.slug,
        category: e.category,
        date: e.date,
        iso_date: e.isoDate,
        description: e.description,
        price: e.price,
        spots_left: e.spotsLeft,
    };
}
async function fetchFromDb(table, mapper) {
    const supabase = getSupabaseAdmin();
    if (!supabase)
        return null;
    const { data, error } = await supabase.from(table).select("*").eq("published", true);
    if (error) {
        console.error(`[catalog] ${table} fetch failed:`, error.message);
        return null;
    }
    if (!data?.length)
        return null;
    return data.map(mapper);
}
export async function listDestinations() {
    const fromDb = await fetchFromDb("destinations", mapDestination);
    return fromDb ?? staticDestinations;
}
export async function getDestinationBySlug(slug) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
        const { data, error } = await supabase
            .from("destinations")
            .select("*")
            .eq("slug", slug)
            .eq("published", true)
            .maybeSingle();
        if (!error && data)
            return mapDestination(data);
    }
    return staticDestinations.find((d) => d.slug === slug) ?? null;
}
export async function listHotels() {
    const fromDb = await fetchFromDb("hotels", mapHotel);
    return fromDb ?? staticHotels;
}
export async function getHotelBySlug(slug) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
        const { data, error } = await supabase
            .from("hotels")
            .select("*")
            .eq("slug", slug)
            .eq("published", true)
            .maybeSingle();
        if (!error && data)
            return mapHotel(data);
    }
    return staticHotels.find((h) => h.slug === slug) ?? null;
}
export async function listEvents() {
    const fromDb = await fetchFromDb("events", mapEvent);
    return fromDb ?? staticEvents;
}
export async function getEventBySlug(slug) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
        const { data, error } = await supabase
            .from("events")
            .select("*")
            .eq("slug", slug)
            .eq("published", true)
            .maybeSingle();
        if (!error && data)
            return mapEvent(data);
    }
    return staticEvents.find((e) => e.slug === slug) ?? null;
}
export async function seedCatalogFromStatic() {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
        throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
    }
    const destRows = staticDestinations.map(destinationToRow);
    const hotelRows = staticHotels.map(hotelToRow);
    const eventRows = staticEvents.map(eventToRow);
    const [destRes, hotelRes, eventRes] = await Promise.all([
        supabase.from("destinations").upsert(destRows, { onConflict: "slug" }),
        supabase.from("hotels").upsert(hotelRows, { onConflict: "slug" }),
        supabase.from("events").upsert(eventRows, { onConflict: "slug" }),
    ]);
    if (destRes.error)
        throw new Error(`destinations seed: ${destRes.error.message}`);
    if (hotelRes.error)
        throw new Error(`hotels seed: ${hotelRes.error.message}`);
    if (eventRes.error)
        throw new Error(`events seed: ${eventRes.error.message}`);
    return {
        destinations: destRows.length,
        hotels: hotelRows.length,
        events: eventRows.length,
    };
}
export function getBackendMode() {
    return isSupabaseConfigured() ? "supabase" : "static";
}
