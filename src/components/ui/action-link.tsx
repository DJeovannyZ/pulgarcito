import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  withArrow?: boolean;
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  className,
  withArrow = true,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
        variant === "primary" && "bg-ember text-canvas hover:bg-ember-soft",
        variant === "secondary" &&
          "border border-cream/20 bg-cream/5 text-cream backdrop-blur hover:border-ember/60 hover:text-ember",
        variant === "ghost" && "px-0 text-cream hover:text-ember",
        className,
      )}
    >
      {children}
      {withArrow ? (
        <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      ) : null}
    </Link>
  );
}
