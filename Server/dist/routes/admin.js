import { Router } from "express";
import { getConfig } from "../config.js";
import { getBackendMode, seedCatalogFromStatic } from "../db/catalog.js";
import { isSupabaseConfigured } from "../db/supabase.js";
export const adminRouter = Router();
adminRouter.get("/health", (_req, res) => {
    res.json({
        ok: true,
        mode: getBackendMode(),
        supabaseConfigured: isSupabaseConfigured(),
    });
});
adminRouter.get("/seed", async (req, res, next) => {
    try {
        const { seedSecret } = getConfig();
        if (!seedSecret || req.query.secret !== seedSecret) {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }
        const result = await seedCatalogFromStatic();
        res.json({ ok: true, ...result });
    }
    catch (e) {
        next(e);
    }
});
