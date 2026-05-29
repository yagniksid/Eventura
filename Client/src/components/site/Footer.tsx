import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-secondary/50">
      <div className="container-luxe grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Editorially curated journeys across 60 countries. Founded in
            Lisbon, designed for travellers who measure trips in moments,
            not miles.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 hover:border-ember hover:text-ember"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          {
            title: "Explore",
            links: [
              ["/destinations", "Destinations"],
              ["/hotels", "Hotels"],
              ["/events", "Events"],
            ] as const,
          },
          {
            title: "Company",
            links: [
              ["/about", "Journal"],
              ["/about", "Our story"],
              ["/contact", "Contact"],
            ] as const,
          },
          {
            title: "Service",
            links: [
              ["/contact", "Concierge"],
              ["/contact", "Press"],
              ["/contact", "Careers"],
            ] as const,
          },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              {col.title}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {col.links.map(([to, label]) => (
                <li key={label}>
                  <Link to={to} className="hover:text-ember">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-luxe flex flex-col items-start justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Eventyura. All journeys reserved.</p>
          <p className="font-display italic">
            "Travel is the only thing you buy that makes you richer."
          </p>
        </div>
      </div>
    </footer>
  );
}