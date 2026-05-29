import { Router } from "express";
import { getDestinationBySlug, getEventBySlug, getHotelBySlug, listDestinations, listEvents, listHotels, } from "../db/catalog.js";
export const catalogRouter = Router();
catalogRouter.get("/destinations", async (_req, res, next) => {
    try {
        res.json(await listDestinations());
    }
    catch (e) {
        next(e);
    }
});
catalogRouter.get("/destinations/:slug", async (req, res, next) => {
    try {
        const item = await getDestinationBySlug(req.params.slug);
        if (!item) {
            res.status(404).json({ error: "Destination not found" });
            return;
        }
        res.json(item);
    }
    catch (e) {
        next(e);
    }
});
catalogRouter.get("/hotels", async (_req, res, next) => {
    try {
        res.json(await listHotels());
    }
    catch (e) {
        next(e);
    }
});
catalogRouter.get("/hotels/:slug", async (req, res, next) => {
    try {
        const item = await getHotelBySlug(req.params.slug);
        if (!item) {
            res.status(404).json({ error: "Hotel not found" });
            return;
        }
        res.json(item);
    }
    catch (e) {
        next(e);
    }
});
catalogRouter.get("/events", async (_req, res, next) => {
    try {
        res.json(await listEvents());
    }
    catch (e) {
        next(e);
    }
});
catalogRouter.get("/events/:slug", async (req, res, next) => {
    try {
        const item = await getEventBySlug(req.params.slug);
        if (!item) {
            res.status(404).json({ error: "Event not found" });
            return;
        }
        res.json(item);
    }
    catch (e) {
        next(e);
    }
});
