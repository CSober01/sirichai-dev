import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { buttonVariants } from "../components/ui/button";

export function LoginPage({ users, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const submitForm = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    if (!password) nextErrors.password = "Please enter your password.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const user = users.find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
    );

    if (!user) {
      setErrors({ email: "No account was found with this email address." });
      return;
    }

    if (user.password !== password) {
      setErrors({ password: "The password is incorrect." });
      return;
    }

    setErrors({});
    onLogin?.();
    toast.success("You are logged in.");
    navigate("/");
  };

  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#F9F8F6] px-4 py-12">
      <section className="w-full max-w-xl rounded-2xl bg-[#EFEEEB] px-6 py-8 sm:px-12 sm:py-10">
        <h1 className="mb-8 text-center text-3xl font-semibold text-[#26231E]">
          Log in
        </h1>

        <form className="space-y-5" onSubmit={submitForm} noValidate>
          <label className="block text-sm font-medium text-[#43403B]">
            Email
            <input
              autoComplete="email"
              className={`mt-2 h-12 w-full rounded-lg border bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B] ${errors.email ? "border-red-500" : "border-[#DAD6D1]"}`}
              name="email"
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((currentErrors) => ({ ...currentErrors, email: "" }));
              }}
              type="email"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
            />
            {errors.email && (
              <span id="login-email-error" className="mt-1 block text-sm text-red-600">
                {errors.email}
              </span>
            )}
          </label>

          <label className="block text-sm font-medium text-[#43403B]">
            Password
            <input
              autoComplete="current-password"
              className={`mt-2 h-12 w-full rounded-lg border bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B] ${errors.password ? "border-red-500" : "border-[#DAD6D1]"}`}
              name="password"
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((currentErrors) => ({ ...currentErrors, password: "" }));
              }}
              type="password"
              value={password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            {errors.password && (
              <span id="login-password-error" className="mt-1 block text-sm text-red-600">
                {errors.password}
              </span>
            )}
          </label>

          <div className="flex justify-center">
          <button
            type="submit"
            className={buttonVariants()}
          >
            Log in
          </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-[#75716B]">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-[#26231E] underline">
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}

