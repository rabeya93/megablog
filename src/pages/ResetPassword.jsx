import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import authService from "../appwrite/auth";
import { Button, Input, Logo } from "../components";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId");
  const secret = searchParams.get("secret");

  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const resetPassword = async ({ password }) => {
    setError("");
    try {
      await authService.resetPassword(userId, secret, password);
      setDone(true);
    } catch (error) {
      setError(error.message);
    }
  };

  const isInvalidLink = !userId || !secret;

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-indigo-500/10 sm:p-10">
        <div className="mb-4 flex justify-center">
          <Logo width="64px" />
        </div>

        {isInvalidLink ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800">Invalid link</h2>
            <p className="mt-2 text-sm text-slate-500">
              This reset link is broken or has expired.
            </p>
            <Link
              to="/forgot-password"
              className="mt-6 inline-block text-sm font-medium text-indigo-600 hover:underline"
            >
              Request a new link
            </Link>
          </div>
        ) : done ? (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
              ✅
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              Password updated
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              You can now sign in with your new password.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-medium text-white shadow-md shadow-indigo-500/20"
            >
              Go to login
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-center text-2xl font-bold text-slate-800">
              Set a new password
            </h2>

            {error && (
              <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                {error}
              </p>
            )}

            <form
              onSubmit={handleSubmit(resetPassword)}
              className="mt-8 space-y-5"
            >
              <Input
                label="New password"
                type="password"
                placeholder="At least 8 characters"
                {...register("password", {
                  required: true,
                  minLength: { value: 8, message: "Use at least 8 characters" },
                })}
              />
              {errors.password && (
                <p className="-mt-3 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}

              <Input
                label="Confirm password"
                type="password"
                placeholder="Type it again"
                {...register("confirm", {
                  required: true,
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
              />
              {errors.confirm && (
                <p className="-mt-3 text-sm text-red-600">
                  {errors.confirm.message}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Update password"}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
