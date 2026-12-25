import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { buttonVariants } from "../components/ui/button";

const emptyForm = {
  name: "",
  username: "",
  email: "",
  password: "",
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function SignUpPage({ users, onSignUp }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.username.trim()) {
      nextErrors.username = "Please enter a username.";
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    const emailIsUsed = users.some(
      (user) => user.email.toLowerCase() === form.email.trim().toLowerCase(),
    );
    if (emailIsUsed) nextErrors.email = "This email is already in use.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSignUp({
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#F9F8F6] px-4 py-12">
        <section className="w-full max-w-xl rounded-2xl bg-[#EFEEEB] px-6 py-12 text-center sm:px-12">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-green-100 text-3xl text-green-700">
            ✓
          </div>
          <h1 className="text-3xl font-semibold text-[#26231E]">
            Sign up successful
          </h1>
          <p className="mt-3 text-[#75716B]">
            Your account has been created successfully.
          </p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className={buttonVariants({ className: "mt-8" })}
          >
            Continue
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#F9F8F6] px-4 py-12">
      <section className="w-full max-w-xl rounded-2xl bg-[#EFEEEB] px-6 py-8 sm:px-12 sm:py-10">
        <h1 className="mb-8 text-center text-3xl font-semibold text-[#26231E]">
          Sign up
        </h1>

        <form className="space-y-5" onSubmit={submitForm} noValidate>
          <label className="block text-sm font-medium text-[#43403B]">
            Name
            <input
              autoComplete="name"
              className="mt-2 h-12 w-full rounded-lg border border-[#DAD6D1] bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B]"
              name="name"
              onChange={updateField}
              value={form.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span id="name-error" className="mt-1 block text-sm text-red-600">
                {errors.name}
              </span>
            )}
          </label>

          <label className="block text-sm font-medium text-[#43403B]">
            Username
            <input
              autoComplete="username"
              className="mt-2 h-12 w-full rounded-lg border border-[#DAD6D1] bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B]"
              name="username"
              onChange={updateField}
              value={form.username}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? "username-error" : undefined}
            />
            {errors.username && (
              <span id="username-error" className="mt-1 block text-sm text-red-600">
                {errors.username}
              </span>
            )}
          </label>

          <label className="block text-sm font-medium text-[#43403B]">
            Email
            <input
              autoComplete="email"
              className={`mt-2 h-12 w-full rounded-lg border bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B] ${errors.email ? "border-red-500" : "border-[#DAD6D1]"}`}
              name="email"
              onChange={updateField}
              type="email"
              value={form.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className="mt-1 block text-sm text-red-600">
                {errors.email}
              </span>
            )}
          </label>

          <label className="block text-sm font-medium text-[#43403B]">
            Password
            <input
              autoComplete="new-password"
              className={`mt-2 h-12 w-full rounded-lg border bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B] ${errors.password ? "border-red-500" : "border-[#DAD6D1]"}`}
              name="password"
              onChange={updateField}
              type="password"
              value={form.password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            {errors.password && (
              <span id="password-error" className="mt-1 block text-sm text-red-600">
                {errors.password}
              </span>
            )}
          </label>

          <div className="flex justify-center">
          <button
            type="submit"
            className={buttonVariants()}
          >
            Sign up
          </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-[#75716B]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#26231E] underline">
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
