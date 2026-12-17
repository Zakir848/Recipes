import ApiRecipesCard from "@/components/ApiRecipesCard";
import SearchBar from "@/components/SearchBar";
import { getRecipesTags, getRecipies } from "@/lib/api/recipies";
import Link from "next/link";

type QueryProps = string | string[] | undefined;

interface PageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: string;
    page: string;
  }>;
}

function getValue(value: QueryProps): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function RecipiesPage({ searchParams }: PageProps) {
  const query = await searchParams;

  const search = getValue(query.search);
  const sort = getValue(query.sort);
  const category = getValue(query.category);
  const page = Number(getValue(query.page)) || 1;

  const limit = 8;

  const skip = (page - 1) * limit;

  const [data, categoryList] = await Promise.all([
    getRecipies(limit, skip, search, category),
    getRecipesTags(),
  ]);

  const filteredRecipies = [...data.recipes];

  const pageHref = (p: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (sort) params.set("sort", sort);
    params.set("page", String(p));
    return `?${params.toString()}`;
  };

  if (sort === "popular") {
    filteredRecipies.sort((a, b) => b.rating - a.rating);
  }

  const totalPage = Math.ceil(data.total / limit);

  const start = Math.max(1, Math.min(page - 1, totalPage - 2));
  const end = Math.min(totalPage, start + 2);

  const pageCount = Array.from(
    { length: end - start + 1 },
    (_, i) => start + i,
  );

  return (
    <div className="min-h-full bg-[#161b26]">
      <div className="relative overflow-hidden text-white">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70 [mask-image:linear-gradient(to_right,transparent,black_55%)]"
        />
        <div className="relative px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            All Recipes
          </h1>
          <p className="mt-2 text-gray-300 sm:text-lg">
            Discover our collection of delicious recipes
          </p>
        </div>
      </div>

      <div className="relative -mt-6 rounded-t-3xl bg-gray-50 text-gray-900 px-4 sm:px-6 lg:px-10 py-8">
        <SearchBar
          search={search}
          sort={sort}
          category={category}
          categoryList={categoryList}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {filteredRecipies.length === 0 ? (
            <div className="col-span-full rounded-2xl bg-white py-16 text-center text-gray-500 ring-1 ring-gray-100">
              No Recipes found
            </div>
          ) : (
            filteredRecipies.map((recipes) => (
              <ApiRecipesCard key={recipes.id} recipes={recipes} />
            ))
          )}
        </div>
        <div className={`gap-2 items-center justify-center mt-10 ${totalPage > 1 ? "flex" : "hidden"}`}>
          <Link
            href={pageHref(Math.max(1, page - 1))}
            aria-label="Previous page"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-100"
          >
            ‹
          </Link>
          <div className="flex gap-2">
            {pageCount.map((p) => {
              const current = page === p;
              return (
                <Link
                  href={pageHref(p)}
                  key={p}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-sm font-semibold transition ${current ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-100"}`}
                >
                  {p}
                </Link>
              );
            })}
          </div>
          <Link
            href={pageHref(Math.max(1, Math.min(totalPage, page + 1)))}
            aria-label="Next page"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-100"
          >
            ›
          </Link>
        </div>
      </div>
    </div>
  );
}
