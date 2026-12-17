"use client";
import Link from "next/link";
import ApiRecipesCard from "@/components/ApiRecipesCard";
import useFavorites from "@/hooks/useFavorites";

export default function FavoritesList() {
  const { favorites, ready } = useFavorites();

  if (!ready) {
    return null;
  }

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-white py-16 text-center ring-1 ring-gray-100">
        <p className="text-5xl text-gray-200">♥</p>
        <p className="text-gray-500">You haven&apos;t saved any recipes yet</p>
        <Link
          href="/recipies"
          className="rounded-full bg-orange-500 px-6 py-2 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition hover:bg-orange-600"
        >
          Browse Recipes
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-gray-500">
        {favorites.length} saved recipes
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
        {favorites.map((recipe) => (
          <ApiRecipesCard key={recipe.id} recipes={recipe} />
        ))}
      </div>
    </>
  );
}
