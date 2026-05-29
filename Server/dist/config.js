import "dotenv/config";
export function getConfig() {
    return {
        port: Number(process.env.PORT ?? 3001),
        clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",
        supabaseUrl: process.env.SUPABASE_URL,
        supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        seedSecret: process.env.SEED_SECRET,
        nodeEnv: process.env.NODE_ENV ?? "development",
    };
}
