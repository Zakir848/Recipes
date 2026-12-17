import FavoritesList from "@/components/FavoritesList";

export default function FavoritesPage() {
  return (
    <div className="min-h-full bg-[#161b26]">
      <div className="relative overflow-hidden text-white">
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600&q=80&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70 [mask-image:linear-gradient(to_right,transparent,black_55%)]"
        />
        <div className="relative px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <h1 className="flex items-center gap-3 text-3xl sm:text-5xl font-extrabold tracking-tight before:content-['♥'] before:text-orange-500">
            My Favorites
          </h1>
          <p className="mt-2 text-gray-300 sm:text-lg">Your saved recipes</p>
        </div>
      </div>

      <div className="relative -mt-6 min-h-[50vh] rounded-t-3xl bg-gray-50 text-gray-900 px-4 sm:px-6 lg:px-10 py-8">
        <FavoritesList />
      </div>
    </div>
  );
}
