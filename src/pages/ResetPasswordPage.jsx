import { useRef, useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { buttonVariants } from "../components/ui/button";

const fields = [
  ["current", "Current password", "current-password"],
  ["next", "New password", "new-password"],
  ["confirm", "Confirm new password", "new-password"],
];

export function ResetPasswordPage({ embedded = false }) {
  const dialog = useRef(null);
  const form = useRef(null);

  const [errors, setErrors] = useState({});

  const review = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const values = new FormData(event.currentTarget);

    const currentPassword = values.get("current");
    const nextPassword = values.get("next");
    const confirmPassword = values.get("confirm");

    if (!nextPassword || nextPassword.length < 8) {
      nextErrors.next = "Password must be at least 8 characters.";
    }

    if (nextPassword !== confirmPassword) {
      nextErrors.confirm = "New passwords do not match.";
    }

    if (currentPassword === nextPassword && currentPassword) {
      nextErrors.next = "New password must be different from current password.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    dialog.current?.showModal();
  };

  const confirm = () => {
    form.current?.reset();
    dialog.current?.close();

    setErrors({});

    toast.success("Password reset", {
      description: "Password has been reset in this demo.",
    });
  };

  return (
    <section>
      {!embedded && (
        <h2 className="mb-6 text-2xl font-semibold">
          Reset password
        </h2>
      )}

      <form
        id="reset-password-form"
        ref={form}
        onSubmit={review}
        className="max-w-[480px] space-y-6"
      >
        {fields.map(([name, label, autoComplete]) => (
          <label
            key={name}
            className="block text-base font-medium text-[#75716B]"
          >
            {label}

            <input
              name={name}
              type="password"
              autoComplete={autoComplete}
              required
              onChange={() =>
                setErrors((prev) => ({
                  ...prev,
                  [name]: "",
                }))
              }
              aria-invalid={!!errors[name]}
              className={`mt-2 h-12 w-full rounded-lg border bg-white px-4 text-[#26231E] outline-none focus:border-[#75716B] ${
                errors[name] ? "border-red-500" : "border-[#DAD6D1]"
              }`}
            />

            {errors[name] && (
              <p className="mt-1 text-sm text-red-600" role="alert">
                {errors[name]}
              </p>
            )}
          </label>
        ))}

        {!embedded && (
          <button type="submit" className={buttonVariants()}>
            Reset password
          </button>
        )}
      </form>

      <dialog
        ref={dialog}
        aria-labelledby="reset-password-title"
        className="m-auto w-[min(90vw,480px)] rounded-xl bg-[#F9F8F6] px-8 py-10 text-center text-[#26231E] shadow-xl backdrop:bg-black/40"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
          className="absolute right-4 top-4 rounded-full p-1 text-[#75716B] hover:bg-[#EFEEEB]"
        >
          <X size={18} />
        </button>

        <h3 id="reset-password-title" className="text-xl font-semibold">
          Reset password
        </h3>

        <p className="mt-2 text-sm text-[#75716B]">
          Do you want to reset your password?
        </p>

        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className={buttonVariants({
              variant: "outline",
              className: "!px-6",
            })}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={confirm}
            className={buttonVariants({
              className: "!px-6",
            })}
          >
            Reset
          </button>
        </div>
      </dialog>
    </section>
  );
}
