import { Link } from "@tanstack/react-router";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-baseline gap-1 font-display text-2xl font-medium tracking-tight ${
        inverted ? "text-bone" : "text-ink"
      }`}
    >
      <span>Eventy</span>
      <span className="text-ember">ura</span>
      <span
        className={`ml-1 h-1.5 w-1.5 translate-y-[-2px] rounded-full ${
          inverted ? "bg-bone" : "bg-ember"
        }`}
      />
    </Link>
  );
}