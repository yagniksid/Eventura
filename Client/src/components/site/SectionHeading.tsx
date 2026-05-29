import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "items-start md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "" : "max-w-2xl"}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-balance text-foreground md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}