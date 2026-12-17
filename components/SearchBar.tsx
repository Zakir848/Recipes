"use client";

import { useState } from "react";

interface Props {
  search?: string;
  sort?: string;
  category?: string;
  categoryList: string[];
}

export default function SearchBar({
  search,
  sort,
  category,
  categoryList,
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(
    () => categoryList.indexOf(category ?? "") >= 9,
  );
  return (
    <form method="GET" className="flex flex-col gap-5 mb-8">
      <div className="flex items-center w-full max-w-xl bg-white rounded-full p-1 pl-5 ring-1 ring-gray-200 shadow-sm transition focus-within:ring-2 focus-within:ring-orange-400">
        <input
          name="search"
          defaultValue={search}
          type="text"
          placeholder="Search for recipes..."
          className="flex-1 min-w-0 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
        />
        <button className="rounded-full bg-orange-500 hover:bg-orange-600 active:scale-95 transition px-6 py-2 text-sm font-semibold text-white cursor-pointer">
          Search
        </button>
      </div>
      <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
          <button
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition cursor-pointer ${!category ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100"}`}
          >
            All
          </button>
          {isOpen ? (
            <>
              {categoryList.map((c) => (
                <button
                  name="category"
                  value={c}
                  key={c}
                  className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition cursor-pointer ${category === c ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100 hover:text-gray-900"}`}
                >
                  {c}
                </button>
              ))}
              <button
                type="button"
                className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                less...
              </button>
            </>
          ) : (
            <>
              {categoryList
                .map((c) => (
                  <button
                    name="category"
                    value={c}
                    key={c}
                    className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition cursor-pointer ${category === c ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100 hover:text-gray-900"}`}
                  >
                    {c}
                  </button>
                ))
                .slice(0, 9)}
              <button
                type="button"
                className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                more...
              </button>
            </>
          )}
        </div>
        <select
          name="sort"
          className="self-end sm:self-auto shrink-0 rounded-full bg-white ring-1 ring-gray-200 px-4 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:bg-gray-100 focus:ring-2 focus:ring-orange-400 transition"
          defaultValue={sort}
        >
          <option value="">Default</option>
          <option value="popular">Popular</option>
        </select>
      </div>
    </form>
  );
}
