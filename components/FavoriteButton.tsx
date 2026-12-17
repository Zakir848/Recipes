"use client";
import { Recipes } from "@/app/types/repicies";
import useFavorites from "@/hooks/useFavorites";

interface Props {
  recipe: Recipes;
  className?: string;
}

export default function FavoriteButton({ recipe, className = "" }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(recipe.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(recipe)}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      className={`flex items-center justify-center rounded-full bg-white/90 shadow transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer ${active ? "text-red-500" : "text-gray-700 hover:text-red-500"} ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-1/2 w-1/2"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
