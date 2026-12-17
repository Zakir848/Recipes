"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { title: "Home", href: "/" },
  { title: "Recipes", href: "/recipies" },
  { title: "Search", href: "/live-search" },
  { title: "Favorites", href: "/favorites" },
];

export default function Navbar() {
  const pathName = usePathname();

  return (
    <div className="sticky top-0 z-50 flex flex-wrap md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-x-6 gap-y-2 w-full px-4 sm:px-6 lg:px-10 py-3 md:py-0 md:h-16 bg-white/95 backdrop-blur text-gray-900 shadow-sm border-b border-gray-100">
      <Link href={"/"} className="text-xl sm:text-2xl font-extrabold tracking-tight select-none">
        <span>Recipe</span>
        <span className="text-orange-600">Hub</span>
      </Link>
      <div className="order-last md:order-none w-full md:w-auto flex items-center gap-5 sm:gap-8 overflow-x-auto md:overflow-visible text-sm font-semibold md:h-full">
        {links.map((link) => {
          const currentPath =
            link.href === "/"
              ? pathName === "/"
              : pathName.startsWith(link.href);
          return (
            <Link
              href={link.href}
              key={link.href}
              className={`flex items-center whitespace-nowrap py-2 md:py-0 md:h-full border-b-2 transition-colors ${currentPath ? "border-orange-500 text-gray-900" : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300"}`}
            >
              {link.title}
            </Link>
          );
        })}
      </div>
      <div className="justify-self-end rounded-full bg-[#1c2740] hover:bg-[#26345a] px-5 py-2 text-sm font-semibold text-white shadow cursor-pointer transition">Login</div>
    </div>
  );
}
