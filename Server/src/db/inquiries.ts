import type { Inquiry } from "../types.js";
import { getSupabaseAdmin } from "./supabase.js";

export interface CreateInquiryInput {
  name: string;
  email: string;
  destination?: string;
  message: string;
}

const devInquiries: Inquiry[] = [];

export async function createInquiry(input: CreateInquiryInput): Promise<Inquiry> {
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

    if (error) throw new Error(error.message);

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

  const inquiry: Inquiry = {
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
