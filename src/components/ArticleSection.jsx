import { useState } from "react";
import { BlogCard } from "./BlogCard";
import { blogPosts } from "../data/blogPosts";


export function ArticleSection() {
  const categories = ["Highlight", "Cat", "Inspiration", "General"];
  const [selectedCategory, setSelectedCategory] = useState("Highlight");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
      <div className="flex w-full flex-col gap-4 rounded-2xl bg-[#EFEEEB] p-4 md:h-[80px] md:flex-row md:items-center md:justify-between md:px-6">
        {/* Search */}
        <div className="relative w-full md:order-2 md:w-[360px]">
          <input
            type="text"
            placeholder="Search"
            className="h-[48px] w-full rounded-lg border border-[#DAD6D1] bg-white pl-4 pr-10 text-sm text-[#26231E] placeholder-[#75716B] transition-colors focus:border-[#75716B] focus:outline-none"
          />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#75716B]"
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
          <div className="flex flex-col gap-1.5 md:hidden">
            <label htmlFor="category-select" className="text-sm text-[#75716B]">
              Category
            </label>

            <div className="relative w-full md:hidden">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex h-[48px] w-full items-center justify-between rounded-lg border border-[#DAD6D1] bg-white px-4 text-sm text-[#75716B]"
              >
                <span>{selectedCategory}</span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  className={`h-4 w-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""
                    }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full z-20 mt-2 w-full rounded-lg border border-[#E5E2DD] bg-white p-2 shadow-lg">
                  {categories.map((category) => {
                    const isActive = selectedCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsDropdownOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm ${isActive
                          ? "font-medium text-[#26231E]"
                          : "text-[#26231E] hover:bg-[#F5F4F2]"
                          }`}
                      >
                        <span className="w-4">
                          {isActive && "✓"}
                        </span>

                        {category}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Category */}
          <div className="hidden flex-row items-center gap-2 md:flex">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`
                    cursor-pointer whitespace-nowrap rounded-lg
                    px-5 py-2.5 text-sm font-medium
                    ${isActive
                      ? "bg-[#DAD6D1] text-[#26231E]"
                      : "text-[#75716B] hover:bg-[#E5E2DD] hover:text-[#26231E]"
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
