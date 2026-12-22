import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#26231E]">
        Page not found
      </h1>
      <p className="mt-3 text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-[#26231E] px-6 py-3 text-sm font-medium text-white hover:opacity-85"
      >
        Back to home
      </Link>
    </main>
  );
}
