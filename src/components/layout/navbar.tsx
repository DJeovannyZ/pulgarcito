"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, X } from "lucide-react";

import { useFavorites } from "@/components/favorites/favorites-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/destinos", label: "Destinos" },
  { href: "/mapa", label: "Mapa" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/acerca", label: "Acerca" },
];

function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5"
      aria-label="Pulgarcito, ir al inicio"
    >
      <span className="grid size-9 place-items-center rounded-full border border-ember/30 bg-ember/10 text-ember transition group-hover:bg-ember/20">
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 19 9.5 7l3 5 2-3L21 19H3Z" />
          <circle cx="17.5" cy="5.5" r="1.8" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-tight text-cream">Pulgarcito</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-muted uppercase">
          El Salvador
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { count, hydrated } = useFavorites();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "border-b border-line/80 bg-canvas/90 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-canvas/80 to-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                    active ? "text-cream" : "text-muted hover:text-cream",
                  )}
                >
                  {link.label}
                  {link.href === "/favoritos" && hydrated && count > 0 ? (
                    <span className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ember px-1.5 py-0.5 text-[10px] font-semibold text-canvas">
                      {count}
                    </span>
                  ) : null}
                  {active ? (
                    <span
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ember"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/favoritos"
              className="hidden items-center gap-2 rounded-full border border-line bg-panel/60 px-3.5 py-2 text-xs font-medium text-cream transition hover:border-ember/50 hover:text-ember sm:inline-flex"
            >
              <Heart className="size-3.5" aria-hidden="true" />
              Mi lista
              {hydrated && count > 0 ? (
                <span className="rounded-full bg-ember px-1.5 text-[10px] font-semibold text-canvas">
                  {count}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="grid size-10 place-items-center rounded-full border border-line bg-panel/70 text-cream transition hover:border-ember/50 hover:text-ember md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-canvas/98 backdrop-blur-xl md:hidden"
        >
          <nav className="container-page flex flex-col gap-1 py-6" aria-label="Navegación móvil">
            {links.map((link, index) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "animate-rise flex items-center justify-between rounded-2xl border px-4 py-4 text-lg transition",
                    active
                      ? "border-ember/30 bg-ember/10 text-ember"
                      : "border-line bg-panel/50 text-cream hover:border-ember/30",
                  )}
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  {link.label}
                  <span className="text-xs tracking-[0.2em] text-muted uppercase">
                    {active ? "Aquí" : "Ir"}
                  </span>
                </Link>
              );
            })}
            <p className="mt-6 px-4 text-xs leading-relaxed text-muted">
              Una guía independiente de El Salvador. 25 destinos, un mapa y el clima en vivo.
            </p>
          </nav>
        </div>
      ) : null}
    </>
  );
}
