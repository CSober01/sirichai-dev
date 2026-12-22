import { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import authorPhoto from "../assets/hero-image.png";

const API_URL = "https://blog-post-project-api.vercel.app/posts";

export function ViewPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const loadPost = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        const response = await axios.get(`${API_URL}/${postId}`, {
          signal: controller.signal,
        });

        if (!cancelled) {
          setPost(response.data);
        }
      } catch (error) {
        if (!cancelled && !axios.isCancel(error)) {
          setHasError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    Promise.resolve().then(() => {
      if (!cancelled) void loadPost();
    });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [postId]);

  const askUserToLogIn = () => {
    setShowLoginDialog(true);
  };

  const copyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Article link copied to clipboard.");
    } catch {
      toast.error("Could not copy the article link.");
    }
  };

  if (isLoading) {
    return <p className="mx-auto max-w-4xl px-4 py-16">Loading...</p>;
  }

  if (hasError || !post) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <p className="mt-3 text-muted-foreground">
          This article may have been removed or the link may be incorrect.
        </p>
        <Link to="/" className="mt-6 inline-block underline">
          Back to articles
        </Link>
      </section>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const profileImage = post.authorAvatar || authorPhoto;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 md:px-8 md:py-16">
      <Link to="/" className="text-sm text-muted-foreground hover:underline">
        ← Back to articles
      </Link>

      <article className="mt-8">
        <p className="mb-3 text-sm font-semibold text-green-700">{post.category}</p>
        <h1 className="text-3xl font-bold leading-tight text-[#26231E] md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-muted-foreground">{post.description}</p>

        <div className="mt-6 flex items-center gap-3 text-sm">
          <img
            src={profileImage}
            alt=""
            className="size-10 shrink-0 rounded-full object-cover"
          />
          <span>{post.author}</span>
          <span className="text-gray-300">|</span>
          <time dateTime={post.date}>{formattedDate}</time>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="mt-8 max-h-[520px] w-full rounded-2xl object-cover"
        />

        <div className="markdown mt-10">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        <section
          aria-labelledby="share-article-heading"
          className="mt-10 border-t border-[#DAD6D1] pt-6"
        >
          <h2
            id="share-article-heading"
            className="mb-4 text-lg font-semibold text-[#26231E]"
          >
            Share this article
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyArticleLink}
              className="rounded-full border border-[#75716B] px-5 py-2 text-sm font-medium hover:bg-[#EFEEEB]"
            >
              Copy link
            </button>
            <a
              href={`https://www.facebook.com/share.php?u=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#75716B] px-5 py-2 text-sm font-medium hover:bg-[#EFEEEB]"
            >
              Facebook
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#75716B] px-5 py-2 text-sm font-medium hover:bg-[#EFEEEB]"
            >
              LinkedIn
            </a>
            <a
              href={`https://www.twitter.com/share?&url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#75716B] px-5 py-2 text-sm font-medium hover:bg-[#EFEEEB]"
            >
              Twitter/X
            </a>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#DAD6D1] pt-6">
          <button
            type="button"
            onClick={askUserToLogIn}
            className="rounded-full border border-[#75716B] px-5 py-2 text-sm font-medium hover:bg-[#EFEEEB]"
          >
            Like ({post.likes ?? 0})
          </button>
          <button
            type="button"
            onClick={askUserToLogIn}
            className="rounded-full bg-[#26231E] px-5 py-2 text-sm font-medium text-white hover:opacity-85"
          >
            Comment
          </button>
        </div>
      </article>

      {showLoginDialog && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 px-4"
          onClick={() => setShowLoginDialog(false)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="login-dialog-title"
            aria-describedby="login-dialog-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="login-dialog-title" className="text-xl font-bold text-[#26231E]">
              Login required
            </h2>
            <p id="login-dialog-description" className="mt-3 text-sm text-[#75716B]">
              Please log in before liking or commenting on this post.
            </p>
            <button
              autoFocus
              type="button"
              onClick={() => setShowLoginDialog(false)}
              className="mt-6 rounded-lg bg-[#26231E] px-5 py-2 text-sm font-medium text-white hover:opacity-85"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
