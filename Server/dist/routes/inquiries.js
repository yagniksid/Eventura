import { Router } from "express";
import { z } from "zod";
import { createInquiry } from "../db/inquiries.js";
const inquirySchema = z.object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(255),
    destination: z.string().trim().max(80).optional(),
    message: z.string().trim().min(10).max(1500),
});
export const inquiriesRouter = Router();
inquiriesRouter.post("/inquiries", async (req, res, next) => {
    try {
        const data = inquirySchema.parse(req.body);
        const inquiry = await createInquiry(data);
        res.status(201).json({ ok: true, id: inquiry.id });
    }
    catch (e) {
        if (e instanceof z.ZodError) {
            res.status(400).json({ error: "Invalid request", details: e.flatten() });
            return;
        }
        next(e);
    }
});
