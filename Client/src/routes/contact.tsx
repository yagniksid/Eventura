import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { api } from "@/lib/api/client";

const schema = z.object({
  name: z.string().trim().min(2, "Required").max(80),
  email: z.string().trim().email("Valid email required").max(255),
  destination: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10, "Tell us a little more").max(1500),
});
type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Concierge — Eventyura" },
      { name: "description", content: "Speak with an Eventyura planner. We reply within one working day." },
      { property: "og:title", content: "Concierge — Eventyura" },
      { property: "og:description", content: "Speak with a real planner. One working day reply." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Page,
});

function Page() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await api.submitInquiry(data);
      toast.success("Brief received", {
        description: `We'll write back within one working day, ${data.name.split(" ")[0]}.`,
      });
      reset();
    } catch {
      toast.error("Could not send your brief", {
        description: "Please try again or email hello@eventyura.com directly.",
      });
    }
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Concierge"
        title={<>Tell us a little. We'll <span className="italic text-ember">design the rest.</span></>}
        description="A 15-minute call with a real planner, no obligation."
      />
      <section className="container-luxe grid gap-16 py-20 lg:grid-cols-[2fr_1fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {([
            ["name", "Your name", "text"],
            ["email", "Email", "email"],
            ["destination", "Destination in mind (optional)", "text"],
          ] as const).map(([n, label, type]) => (
            <div key={n}>
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
              <input
                type={type}
                {...register(n)}
                className="mt-2 w-full border-b border-border bg-transparent py-3 text-lg outline-none transition focus:border-ember"
              />
              {errors[n] && <p className="mt-2 text-xs text-destructive">{errors[n]?.message as string}</p>}
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Tell us about the trip</label>
            <textarea
              rows={5}
              {...register("message")}
              className="mt-2 w-full border-b border-border bg-transparent py-3 text-lg outline-none transition focus:border-ember"
              placeholder="Who's travelling, when, and what would make it unforgettable?"
            />
            {errors.message && <p className="mt-2 text-xs text-destructive">{errors.message.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition hover:bg-ember disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Send the brief"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>
        <aside className="space-y-8 self-start rounded-md border border-border bg-card p-8">
          <div>
            <h3 className="font-display text-2xl font-medium">Lisbon studio</h3>
            <p className="mt-2 text-sm text-muted-foreground">Rua das Flores 142<br />1200-195 Lisboa, Portugal</p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="inline-flex items-center gap-3"><Mail className="h-4 w-4 text-ember" /> hello@eventyura.com</p>
            <p className="inline-flex items-center gap-3"><Phone className="h-4 w-4 text-ember" /> +351 21 000 0000</p>
          </div>
          <p className="text-xs text-muted-foreground">Average reply time: 6 hours.</p>
        </aside>
      </section>
    </SiteLayout>
  );
}