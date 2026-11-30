import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-ember uppercase">
            <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-display text-3xl leading-[1.05] tracking-tight text-cream md:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
