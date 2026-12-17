import ApiRecipesCard from "@/components/ApiRecipesCard";
import HomeHero from "@/components/HomeHero";
import { getRecipies } from "@/lib/api/recipies";
import Link from "next/link";

interface Props {
  searchParams: Promise<{
    search: string;
  }>;
}

const getValue = (value: string) => {
  return value ?? "";
};

export default async function HomePage({ searchParams }: Props) {
  const query = await searchParams;
  const data = await getRecipies(4);

  const search = getValue(query.search);

  return (
    <section className="bg-[#161b26] ">
      <HomeHero search={search} />
      <div className="relative z-10 rounded-t-3xl bg-white text-gray-900 p-5 sm:p-6 sm:pb-12 shadow-2xl shadow-black/40">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Featured Recipes
          </h2>
          <Link
            href="/recipies"
            className="text-sm font-semibold text-gray-700 transition hover:text-orange-600"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {data.recipes.map((item) => (
            <ApiRecipesCard key={item.id} recipes={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
