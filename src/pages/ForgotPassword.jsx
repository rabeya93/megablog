import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import authService from "../appwrite/auth";
import { Button, Input, Logo } from "../components";

function ForgotPassword() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const sendLink = async ({ email }) => {
    setError("");
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-indigo-500/10 sm:p-10">
        <div className="mb-4 flex justify-center">
          <Logo width="64px" />
        </div>

        {sent ? (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
              ✉️
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              Check your email
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              We sent a password reset link to your email. It may take a minute,
              and it can land in your spam folder.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-block text-sm font-medium text-indigo-600 hover:underline"
            >
              &larr; Back to login
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-center text-2xl font-bold text-slate-800">
              Forgot your password?
            </h2>
            <p className="mt-2 text-center text-sm text-slate-500">
              Enter your email and we will send you a reset link.
            </p>

            {error && (
              <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit(sendLink)} className="mt-8 space-y-5">
              <Input
                label="Email"
                placeholder="you@example.com"
                type="email"
                {...register("email", { required: true })}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send reset link"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Remembered it?{" "}
              <Link
                to="/login"
                className="font-medium text-indigo-600 hover:underline"
              >
                Back to login
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
