import LiveSearch from "@/components/LiveSearch";

export default function LiveSearchPage() {
  return (
    <div className="min-h-full bg-[#161b26]">
      <LiveSearch>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Search Recipes
        </h1>
        <p className="mt-2 text-gray-300 sm:text-lg">
          Find exactly what you&apos;re craving
        </p>
      </LiveSearch>
    </div>
  );
}
