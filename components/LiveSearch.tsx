"use client";
import { useState } from "react";
import ApiRecipesCard from "@/components/ApiRecipesCard";
import useDebaunce from "@/hooks/useDebaunce";
import useRecipies from "@/hooks/useRecipies";

const LIMIT = 12;

interface Props {
  children: React.ReactNode;
}

export default function LiveSearch({ children }: Props) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebaunce(search);
  const { data, error, isLoading } = useRecipies(debouncedSearch, page, LIMIT);

  const totalPage = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1;
  const pageCount = Array.from({ length: totalPage }, (_, i) => i + 1);

  return (
    <>
      <div className="relative overflow-hidden text-white">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1600&q=80&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70 [mask-image:linear-gradient(to_right,transparent,black_55%)]"
        />
        <div className="relative px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20">
          {children}
          <div className="mt-6 flex items-center w-full max-w-xl bg-white rounded-full p-1 pl-5 ring-2 ring-orange-400/70 shadow-lg shadow-black/30 transition focus-within:ring-orange-500">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search for recipes..."
              className="flex-1 min-w-0 bg-transparent py-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none"
            />
            <span className="rounded-full bg-orange-500 px-6 py-2 text-sm font-semibold text-white">
              Search
            </span>
          </div>
        </div>
      </div>

      <div className="relative -mt-6 min-h-[50vh] rounded-t-3xl bg-gray-50 text-gray-900 px-4 sm:px-6 lg:px-10 py-8">
        <p className="mb-6 text-sm text-gray-500">
          {data
            ? debouncedSearch.trim()
              ? `About ${data.total} results for "${debouncedSearch.trim()}"`
              : `${data.total} recipes`
            : " "}
        </p>

        {error ? (
          <div className="rounded-2xl bg-white py-16 text-center text-red-500 ring-1 ring-red-100">
            {error.message}
          </div>
        ) : isLoading && !data ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-white ring-1 ring-gray-100"
              />
            ))}
          </div>
        ) : data && data.recipes.length === 0 ? (
          <div className="rounded-2xl bg-white py-16 text-center text-gray-500 ring-1 ring-gray-100">
            No Recipes found
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6 transition-opacity ${isLoading ? "opacity-60" : ""}`}
          >
            {data?.recipes.map((recipe) => (
              <ApiRecipesCard key={recipe.id} recipes={recipe} />
            ))}
          </div>
        )}

        {totalPage > 1 && (
          <div className="flex gap-2 items-center justify-center mt-10">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ‹
            </button>
            {pageCount.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setPage(p)}
                className={`flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-sm font-semibold transition cursor-pointer ${page === p ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-100"}`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPage, p + 1))}
              disabled={page === totalPage}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </>
  );
}
