"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "pulgarcito:favorites:v1";
const EMPTY_FAVORITES: string[] = [];

let cachedRaw: string | null | undefined;
let cachedValue: string[] = EMPTY_FAVORITES;
const listeners = new Set<() => void>();

function readStoredFavorites(): string[] {
  if (typeof window === "undefined") return EMPTY_FAVORITES;

  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY_FAVORITES;
  }

  if (raw === cachedRaw) return cachedValue;

  let next = EMPTY_FAVORITES;
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        next = Array.from(
          new Set(parsed.filter((value): value is string => typeof value === "string")),
        );
      }
    } catch {
      next = EMPTY_FAVORITES;
    }
  }

  cachedRaw = raw;
  cachedValue = next;
  return next;
}

function persistFavorites(next: string[]): void {
  const unique = Array.from(new Set(next));

  try {
    const raw = JSON.stringify(unique);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
  } catch {
    // El navegador puede bloquear localStorage en modo privado.
  }

  cachedValue = unique;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerFavorites(): string[] {
  return EMPTY_FAVORITES;
}

function getClientHydrated(): boolean {
  return true;
}

function getServerHydrated(): boolean {
  return false;
}

interface FavoritesContextValue {
  favorites: string[];
  count: number;
  hydrated: boolean;
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  removeFavorite: (slug: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(subscribe, readStoredFavorites, getServerFavorites);
  const hydrated = useSyncExternalStore(subscribe, getClientHydrated, getServerHydrated);

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  const toggleFavorite = useCallback((slug: string) => {
    const current = readStoredFavorites();
    persistFavorites(
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }, []);

  const removeFavorite = useCallback((slug: string) => {
    persistFavorites(readStoredFavorites().filter((item) => item !== slug));
  }, []);

  const clearFavorites = useCallback(() => persistFavorites([]), []);

  const value = useMemo(
    () => ({
      favorites,
      count: favorites.length,
      hydrated,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
    }),
    [favorites, hydrated, isFavorite, toggleFavorite, removeFavorite, clearFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites debe usarse dentro de FavoritesProvider.");
  }

  return context;
}
