"use client";
import { useCallback, useSyncExternalStore } from "react";
import { Recipes } from "@/app/types/repicies";

const STORAGE_KEY = "favorites";
const EMPTY: Recipes[] = [];
const listeners = new Set<() => void>();

let cache: { raw: string | null; value: Recipes[] } = {
  raw: null,
  value: EMPTY,
};

function readFavorites(): Recipes[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cache.raw) {
    let value = EMPTY;
    try {
      value = raw ? (JSON.parse(raw) as Recipes[]) : EMPTY;
    } catch {
      value = EMPTY;
    }
    cache = { raw, value };
  }
  return cache.value;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export default function useFavorites() {
  const favorites = useSyncExternalStore<Recipes[] | null>(
    subscribe,
    readFavorites,
    () => null,
  );

  const isFavorite = useCallback(
    (id: Recipes["id"]) => (favorites ?? EMPTY).some((f) => f.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((recipe: Recipes) => {
    const current = readFavorites();
    const next = current.some((f) => f.id === recipe.id)
      ? current.filter((f) => f.id !== recipe.id)
      : [...current, recipe];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    listeners.forEach((listener) => listener());
  }, []);

  return {
    favorites: favorites ?? EMPTY,
    ready: favorites !== null,
    isFavorite,
    toggleFavorite,
  };
}
