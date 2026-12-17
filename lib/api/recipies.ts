import "server-only";
import { ApiError, apiGet } from "./http";
import { Recipes, RecipesResponse } from "@/app/types/repicies";

export async function getRecipies(
  limit = 12,
  skip = 0,
  search = "",
  category = "",
): Promise<RecipesResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });
  const q = search.trim();

  if (q && category) {
    const all = await apiGet<RecipesResponse>(
      `/recipes/search?${new URLSearchParams({ q, limit: "0" }).toString()}`,
    );
    const matches = all.recipes.filter((r) => r.tags.includes(category));
    return {
      recipes: matches.slice(skip, skip + limit),
      total: matches.length,
      skip,
      limit,
    };
  }

  if (category) {
    return apiGet<RecipesResponse>(
      `/recipes/tag/${encodeURIComponent(category)}?${params.toString()}`,
    );
  }

  if (q) {
    params.set("q", q);
    return apiGet<RecipesResponse>(`/recipes/search?${params.toString()}`);
  }

  return apiGet<RecipesResponse>(`/recipes?${params.toString()}`);
}

export async function getRecipesById(id: string): Promise<Recipes | null> {
  try {
    return await apiGet<Recipes>(`/recipes/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status) {
      return null;
    }

    throw error;
  }
}

export function getRecipesTags() {
  return apiGet<string[]>("/recipes/tags");
}
