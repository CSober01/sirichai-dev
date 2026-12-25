import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BlogCard } from "./BlogCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API_URL = "https://blog-post-project-api.vercel.app/posts";
const PAGE_SIZE = 6;

export function ArticleSection() {
  const categories = ["Highlight", "Cat", "Inspiration", "General"];
  const [selectedCategory, setSelectedCategory] = useState("Highlight");
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const requestId = useRef(0);
  const controllerRef = useRef(null);
  const postsRef = useRef([]);

  const fetchPosts = useCallback(async (nextPage, category, replace = false) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const currentRequest = ++requestId.current;

    try {
      // Defer the loading state update past the synchronous effect call.
      await Promise.resolve();
      if (currentRequest !== requestId.current || controller.signal.aborted) return;
      setIsLoading(true);
      const params = { page: nextPage, limit: PAGE_SIZE };
      if (category !== "Highlight") params.category = category;

      const { data } = await axios.get(API_URL, { params, signal: controller.signal });
      if (currentRequest !== requestId.current) return;

      const incomingPosts = Array.isArray(data.posts) ? data.posts : [];
      const currentPosts = replace ? [] : postsRef.current;
      const knownIds = new Set(currentPosts.map((post) => post.id));
      const uniqueIncomingPosts = incomingPosts.filter((post) => {
        if (knownIds.has(post.id)) return false;
        knownIds.add(post.id);
        return true;
      });
      const nextPosts = [...currentPosts, ...uniqueIncomingPosts];
      postsRef.current = nextPosts;
      setPosts(nextPosts);
      setPage(nextPage);
      setHasMore(Boolean(data.nextPage) && incomingPosts.length === PAGE_SIZE && uniqueIncomingPosts.length > 0);
    } catch (error) {
      if (axios.isCancel(error)) return;
      console.error("Failed to load blog posts:", error);
      if (replace) {
        postsRef.current = [];
        setPosts([]);
        setHasMore(false);
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) void fetchPosts(1, selectedCategory, true);
    });

    return () => {
      cancelled = true;
      requestId.current += 1;
      controllerRef.current?.abort();
    };
  }, [fetchPosts, selectedCategory]);

  useEffect(() => {
    const keyword = searchKeyword.trim();
    if (!keyword) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      try {
        const params = { page: 1, limit: PAGE_SIZE, keyword };
        if (selectedCategory !== "Highlight") params.category = selectedCategory;

        const { data } = await axios.get(API_URL, {
          params,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setSearchResults(Array.isArray(data.posts) ? data.posts : []);
          setSearchError(false);
        }
      } catch (error) {
        if (!controller.signal.aborted && !axios.isCancel(error)) {
          console.error("Failed to search blog posts:", error);
          setSearchResults([]);
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, 300);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [searchKeyword, selectedCategory]);

  const loadMore = async () => {
    if (isLoading || isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    try { await fetchPosts(page + 1, selectedCategory); }
    finally { setIsLoadingMore(false); }
  };

  return (
    <section className="flex w-full flex-col px-4 py-8 md:px-8 md:py-10 xl:px-30">
      <h2 className="mb-4 text-2xl font-bold text-[#26231E] md:mb-6">
        Latest articles
      </h2>

      <div className="flex w-full flex-col gap-3 rounded-2xl bg-[#EFEEEB] p-4 md:h-20 md:flex-row md:items-center md:justify-between md:gap-4 md:px-6">
        <div className="relative w-full md:order-2 md:w-90">
          <input
            type="text"
            placeholder="Search"
            value={searchKeyword}
            onChange={(event) => {
              const value = event.target.value;
              setSearchKeyword(value);
              setSearchResults([]);
              setSearchError(false);
              setIsSearching(Boolean(value.trim()));
            }}
            aria-label="Search articles"
            aria-expanded={Boolean(searchKeyword.trim())}
            aria-controls="article-search-results"
            className="h-14 min-h-14 w-full rounded-xl border border-[#DAD6D1] bg-white pl-4 pr-11 text-base text-[#26231E] placeholder-[#75716B] transition-colors focus:border-[#75716B] focus:outline-none md:h-12 md:min-h-12 md:rounded-lg md:text-sm"
          />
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
          {searchKeyword.trim() && (
            <div
              id="article-search-results"
              className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-[#DAD6D1] bg-white shadow-lg"
            >
              {isSearching ? (
                <p className="px-4 py-3 text-sm text-[#75716B]" role="status">
                  Searching...
                </p>
              ) : searchError ? (
                <p className="px-4 py-3 text-sm text-[#75716B]" role="status">
                  Could not load search results. Please try again.
                </p>
              ) : searchResults.length > 0 ? (
                <ul>
                  {searchResults.map((result) => (
                    <li key={result.id}>
                      <Link
                        to={`/post/${result.id}`}
                        className="block px-4 py-3 text-sm text-[#26231E] hover:bg-[#F5F4F2]"
                      >
                        {result.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-3 text-sm text-[#75716B]" role="status">
                  No matching articles found.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col md:order-1 md:flex-row">
          <div className="w-full md:hidden">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="h-14 min-h-14 w-full data-[size=default]:h-14 rounded-xl border border-[#DAD6D1] bg-white px-4 text-base text-[#75716B] md:h-12 md:min-h-12 md:data-[size=default]:h-12 md:rounded-lg md:text-sm">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border border-[#DAD6D1] bg-white p-1 shadow-md">
                {categories.map((category) => (
                  <SelectItem key={category} value={category} className="min-h-12 rounded-lg pl-9 pr-3 text-base text-[#26231E] data-highlighted:bg-[#F5F4F2]">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="hidden flex-row items-center gap-2 md:flex">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  disabled={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${isActive ? "cursor-not-allowed bg-[#DAD6D1] text-[#26231E]" : "cursor-pointer text-[#75716B] hover:bg-[#F5F4F2] hover:text-[#26231E]"}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isLoading && !isLoadingMore && <p className="mt-6 text-center text-[#75716B]">Loading...</p>}

      <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-12">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            authorAvatar={post.authorAvatar}
            date={post.date ? new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : ""}
          />
        ))}
      </div>

      {((hasMore && !isLoading) || isLoadingMore) && (
        <button
          type="button"
          onClick={loadMore}
          disabled={isLoadingMore}
          aria-live="polite"
          className={`mx-auto mt-10 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-4 md:mt-20 md:mb-12 ${isLoadingMore ? "text-[#75716B] no-underline" : "text-[#26231E] underline underline-offset-2 hover:text-[#75716B]"}`}
        >
          {isLoadingMore ? "Loading..." : "View more"}
        </button>
      )}
    </section>
  );
}

















