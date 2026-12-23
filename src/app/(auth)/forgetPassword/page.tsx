"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleForgotPassword = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const { error } =
        await authClient.requestPasswordReset({
          email: email.trim(),
          redirectTo: ("/reset-password"),
        });

      if (error) {
        toast.error(error.message);
        return;
      }

      setSent(true);

      toast.success("If your account exists, a reset link will be sent.");

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="max-w-md w-full p-8 shadow-lg rounded-xl">

        <h1 className="text-2xl font-bold mb-4">
          Forgot Password?
        </h1>

        {!sent ? (
          <form onSubmit={handleForgotPassword}>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border p-3 rounded-lg mb-4"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white p-3 rounded-lg"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

          </form>
        ) : (
          <p>
            If your account exists, you will receive a reset email.
          </p>
        )}

        <Link href="/login">
          Back to Login
        </Link>

      </div>
    </div>
  );
};

export default ForgotPasswordPage;