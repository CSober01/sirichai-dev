import { useState } from "react";

const CATEGORIES = ["Highlight", "Cat", "Inspiration", "General"];

export function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState("Highlight");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="w-full flex flex-col px-4 md:px-8 xl:px-[120px] py-8 md:py-10">
      {/* หัวข้อ Latest articles */}
      <h2 className="text-2xl font-bold text-[#26231E] mb-4 md:mb-6">
        Latest articles
      </h2>

      {/* แถบ Filter & Search ใช้ flex ยืดตามขนาดจอและเว้นขอบซ้าย-ขวา 120px */}
      <div className="w-full flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#EFEEEB] rounded-2xl p-4 md:px-6 md:h-[80px]">
        {/* ช่องค้นหา (Mobile อยู่บน / Desktop อยู่ขวา) */}
        <div className="relative w-full md:w-[360px] md:order-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="w-full h-[48px] bg-white border border-[#DAD6D1] rounded-lg pl-4 pr-10 text-sm text-[#26231E] placeholder-[#75716B] focus:outline-none focus:border-[#75716B] transition-colors"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="w-5 h-5 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>

        {/* หมวดหมู่ (Mobile เป็น Dropdown / Desktop เป็น Tabs) */}
        <div className="flex flex-col md:flex-row md:order-1">
          {/* Mobile: Category Select */}
          <div className="flex flex-col gap-1.5 md:hidden">
            <label htmlFor="category-select" className="text-sm text-[#75716B]">
              Category
            </label>
            <div className="relative flex items-center">
              <select
                id="category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-[48px] appearance-none bg-white border border-[#DAD6D1] rounded-lg pl-4 pr-10 text-sm text-[#75716B] focus:text-[#26231E] focus:outline-none focus:border-[#75716B] transition-colors cursor-pointer"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-4 h-4 text-[#75716B] absolute right-3.5 pointer-events-none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </div>
          </div>

          {/* Desktop: Category Tabs */}
          <div className="hidden md:flex flex-row items-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#DAD6D1] text-[#26231E]"
                      : "text-[#75716B] hover:text-[#26231E] hover:bg-[#E5E2DD]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
