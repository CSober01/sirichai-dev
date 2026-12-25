import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button";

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
        className={buttonVariants({ className: "mt-6" })}
      >
        Back to home
      </Link>
    </main>
  );
}
