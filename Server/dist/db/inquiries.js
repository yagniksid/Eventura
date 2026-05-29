import { getSupabaseAdmin } from "./supabase.js";
const devInquiries = [];
export async function createInquiry(input) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
        const { data, error } = await supabase
            .from("inquiries")
            .insert({
            name: input.name,
            email: input.email,
            destination: input.destination ?? null,
            message: input.message,
        })
            .select("id, name, email, destination, message, status, created_at")
            .single();
        if (error)
            throw new Error(error.message);
        return {
            id: data.id,
            name: data.name,
            email: data.email,
            destination: data.destination,
            message: data.message,
            status: data.status,
            createdAt: data.created_at,
        };
    }
    const inquiry = {
        id: crypto.randomUUID(),
        name: input.name,
        email: input.email,
        destination: input.destination ?? null,
        message: input.message,
        status: "new",
        createdAt: new Date().toISOString(),
    };
    devInquiries.push(inquiry);
    console.info("[dev] Inquiry stored in memory:", inquiry.id);
    return inquiry;
}
