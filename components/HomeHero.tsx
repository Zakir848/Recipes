import React from "react";

interface Props {
  search: string;
}

export default function HomeHero({ search }: Props) {
  return (
    <div className="relative flex flex-col-reverse md:flex-row items-center overflow-hidden bg-[#161b26] bg-[radial-gradient(ellipse_at_top_left,#273043_0%,#161b26_60%)] text-white min-h-[420px] lg:min-h-[480px] xl:min-h-[540px]">
      <div className="relative z-10 flex flex-col w-full md:w-1/2 px-6 py-10 sm:px-10 lg:px-16 xl:px-24">
        <p className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight">
          Discover Delicious
        </p>
        <p className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight text-orange-500 mb-4">
          Recipes
        </p>
        <p className="text-base sm:text-lg text-gray-200">
          Find, save and cook your favorite recipes
        </p>
        <p className="text-base sm:text-lg text-gray-200">
          from around the world.
        </p>
        <form
          className="flex items-center mt-8 w-full max-w-md bg-white rounded-full justify-between p-1 pl-5 ring-2 ring-orange-400/70 shadow-lg shadow-black/30 focus-within:ring-orange-500 transition"
          action="/recipies"
          method="GET"
        >
          <input
            name="search"
            defaultValue={search}
            type="text"
            placeholder="Search for recipes..."
            className="flex-1 min-w-0 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
          />
          <button className="rounded-full bg-orange-500 hover:bg-orange-600 active:scale-95 transition p-2 px-6 text-sm font-semibold text-white cursor-pointer">
            Search
          </button>
        </form>
      </div>
      <div className="relative w-full h-64 sm:h-80 md:h-auto md:absolute md:right-0 md:top-0 md:bottom-0 md:w-3/5">
        <img
          src="https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/salmon_sauteed.jpg"
          alt=""
          className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,transparent,black_35%)] md:[mask-image:linear-gradient(to_right,transparent,black_45%)]"
        />
      </div>
    </div>
  );
}
