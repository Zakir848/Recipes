import { RecipesResponse } from "@/app/types/repicies";
import { fetcher } from "@/lib/api/client-fetcher";
import useSWR from "swr";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function useRecipies(search: string, page: number, limit = 12) {
  const skip = (page - 1) * limit;

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  search = search.trim();

  const endpoint = search ? "/recipes/search" : "/recipes";

  if (search) {
    params.set("q", search);
  }

  const key = `${API_URL}${endpoint}?${params.toString()}`;

  return useSWR<RecipesResponse, Error>(key, fetcher, {
    keepPreviousData: true,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 2000,
    errorRetryCount: 2,
  });
}
