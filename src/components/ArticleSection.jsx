
import { useState } from "react";
import { BlogCard } from "./BlogCard";
import { blogPosts } from "../data/blogPosts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ArticleSection() {
  const categories = ["Highlight", "Cat", "Inspiration", "General"];
  const [selectedCategory, setSelectedCategory] = useState("Highlight");

  const filteredPosts = blogPosts.filter((post) => {
    if (selectedCategory === "Highlight") {
      return true;
    }

    return post.category === selectedCategory;
  });

  return (
    <section className="flex w-full flex-col px-4 py-8 md:px-8 md:py-10 xl:px-[120px]">
      {/* Heading */}
      <h2 className="mb-4 text-2xl font-bold text-[#26231E] md:mb-6">
        Latest articles
      </h2>

      {/* Filter and Search */}
      <div className="flex w-full flex-col gap-3 rounded-2xl bg-[#EFEEEB] p-4 md:h-[80px] md:flex-row md:items-center md:justify-between md:gap-4 md:px-6">
        {/* Search */}
        <div className="relative w-full md:order-2 md:w-[360px]">
          <input
            type="text"
            placeholder="Search"
            className="h-14 min-h-14 w-full rounded-xl border border-[#DAD6D1] bg-white pl-4 pr-11 text-base text-[#26231E] placeholder-[#75716B] transition-colors focus:border-[#75716B] focus:outline-none md:h-[48px] md:min-h-[48px] md:rounded-lg md:text-sm" />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9A9A9A]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>

        {/* Category */}
        <div className="flex flex-col md:order-1 md:flex-row">
          {/* Mobile Category */}
          <div className="w-full md:hidden">
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger
                className="h-14 min-h-14 w-full data-[size=default]:h-14 rounded-xl border border-[#DAD6D1] bg-white px-4 text-base text-[#75716B] md:h-[48px] md:min-h-[48px] md:data-[size=default]:h-[48px] md:rounded-lg md:text-sm"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent className="rounded-xl border border-[#DAD6D1] bg-white p-1 shadow-md">
                {categories.map((category) => (
                  <SelectItem
                    key={category}
                    value={category}
                    className="min-h-12 rounded-lg pl-9 pr-3 text-base text-[#26231E] data-[highlighted]:bg-[#F5F4F2]"                  >
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Category */}
          <div className="hidden flex-row items-center gap-2 md:flex">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  disabled={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`
                    whitespace-nowrap rounded-lg
                    px-5 py-2.5 text-sm font-medium
                    transition-colors
                    ${isActive
                      ? "cursor-not-allowed bg-[#DAD6D1] text-[#26231E]"
                      : "cursor-pointer text-[#75716B] hover:bg-[#F5F4F2] hover:text-[#26231E]"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Blog Cards */}
      <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-12">
        {filteredPosts.map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            authorAvatar={post.authorAvatar}
            date={post.date}
          />
        ))}
      </div>
    </section>
  );
}
