import FavoriteButton from "@/components/FavoriteButton";
import { getRecipesById } from "@/lib/api/recipies";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function RecipesDetail({
  params,
}: PageProps<"/recipies/[id]">) {
  const { id } = await params;
  const recipe = await getRecipesById(id);

  if (!recipe) {
    notFound();
  }

  const totalTime =
    Number(recipe.prepTimeMinutes) + Number(recipe.cookTimeMinutes);

  return (
    <div className="min-h-full bg-gray-50 text-gray-900 px-4 sm:px-6 lg:px-10 py-8">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl bg-white p-5 sm:p-8 shadow-xl ring-1 ring-gray-100 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-4">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full aspect-square rounded-2xl object-cover shadow-md"
          />
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-orange-50 p-3 text-center">
              <p className="text-xs text-gray-500">Total Time</p>
              <p className="font-bold">{totalTime} min</p>
            </div>
            <div className="rounded-2xl bg-orange-50 p-3 text-center">
              <p className="text-xs text-gray-500">Servings</p>
              <p className="font-bold">{recipe.servings} people</p>
            </div>
            <div className="rounded-2xl bg-orange-50 p-3 text-center">
              <p className="text-xs text-gray-500">Rating</p>
              <p className="font-bold">{recipe.rating} / 5</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Link
            href="/recipies"
            className="self-start text-sm font-medium text-gray-500 transition hover:text-orange-600"
          >
            ← Back to Recipes
          </Link>

          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {recipe.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <p className="font-bold before:content-['★'] before:mr-1 before:text-amber-400">
                  {recipe.rating}
                  <span className="ml-1 font-normal text-gray-500">
                    ({recipe.reviewCount} reviews)
                  </span>
                </p>
                <p className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                  {recipe.cuisine}
                </p>
                <p className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                  {recipe.difficulty}
                </p>
              </div>
            </div>
            <FavoriteButton
              recipe={recipe}
              className="h-11 w-11 shrink-0 ring-1 ring-gray-200"
            />
          </div>

          <div className="grid grid-cols-3 divide-x divide-gray-100 rounded-2xl ring-1 ring-gray-100">
            <div className="p-3 text-center">
              <p className="font-bold before:content-['⏱'] before:mr-1">
                {totalTime} min
              </p>
              <p className="text-xs text-gray-500">
                Prep: {recipe.prepTimeMinutes} min
              </p>
            </div>
            <div className="p-3 text-center">
              <p className="font-bold before:content-['🔥'] before:mr-1">
                {recipe.caloriesPerServing} cal
              </p>
              <p className="text-xs text-gray-500">per serving</p>
            </div>
            <div className="p-3 text-center">
              <p className="font-bold before:content-['👥'] before:mr-1">
                {recipe.servings}
              </p>
              <p className="text-xs text-gray-500">servings</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="mb-3 text-lg font-bold">Ingredients</h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700 marker:text-orange-500">
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-lg font-bold">Instructions</h2>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-700 marker:font-bold marker:text-orange-500">
                {recipe.instructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
