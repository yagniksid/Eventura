import cors from "cors";
import express from "express";
import { getConfig } from "./config.js";
import { adminRouter } from "./routes/admin.js";
import { catalogRouter } from "./routes/catalog.js";
import { inquiriesRouter } from "./routes/inquiries.js";
const { port, clientUrl } = getConfig();
const app = express();
app.use(cors({
    origin: [clientUrl, "http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
}));
app.use(express.json());
app.use("/api", adminRouter);
app.use("/api", catalogRouter);
app.use("/api", inquiriesRouter);
app.use((err, _req, res, _next) => {
    console.error(err);
    const message = err instanceof Error ? err.message : "Internal server error";
    res.status(500).json({ error: message });
});
app.listen(port, () => {
    console.log(`Eventyura API running at http://localhost:${port}`);
    console.log(`  Health: http://localhost:${port}/api/health`);
});
