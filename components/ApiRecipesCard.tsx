import Link from "next/link";
import { Recipes } from "@/app/types/repicies";
import FavoriteButton from "./FavoriteButton";

interface Props {
  recipes: Recipes;
}
export default function ApiRecipesCard({ recipes }: Props) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white text-gray-900 shadow-md ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <Link href={`/recipies/${recipes.id}`}>
          <img
            src={recipes.image}
            alt={recipes.name}
            className="w-full h-48 object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>
        <FavoriteButton
          recipe={recipes}
          className="absolute top-3 right-3 h-8 w-8"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div>
          <p className="font-bold text-base leading-snug line-clamp-1">
            {recipes.name}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
          <p className="font-medium text-gray-700">{recipes.cuisine}</p>
          <p className="before:content-['⏱'] before:mr-1">
            {recipes.prepTimeMinutes} min
          </p>
          <p className="before:content-['🔥'] before:mr-1">
            {recipes.caloriesPerServing} cal
          </p>
        </div>
        <div className="flex items-center gap-1">
          <p className="font-bold text-sm before:content-['★'] before:mr-1 before:text-amber-400 before:text-base">
            {recipes.rating}
          </p>
          <p className="text-xs text-gray-500">{`(${recipes.reviewCount})`}</p>
        </div>
        <Link
          href={`/recipies/${recipes.id}`}
          className="mt-auto self-center inline-flex items-center gap-2 rounded-full bg-[#1c2740] px-5 py-2 text-xs font-semibold text-white shadow transition hover:bg-[#26345a]"
        >
          View Details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
