
"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FaGoogle,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import { MdShoppingBasket } from "react-icons/md";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const router=useRouter()
  const [showPassword, setShowPassword] = useState(false);
  const handleLoginButton = async (e:React.FormEvent<HTMLFormElement>) => { 
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries()) as { name: string;
      email: string;
      password: string; }
    console.log("user", user);
    const { data, error } = await authClient.signIn.email({
      ...user,
      callbackURL:"/"
    })
  if (data) { 
      console.log(data)
      toast.success(`${user.name} user successfully register!! `)
    router.push("/login")
    }
    if (error) { 
      console.log(error)
    }
  }
  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#FAF9F2] px-4 py-10">

      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl">

        {/* Header */}
        <div className="bg-[#205D37] px-6 py-8 text-center sm:px-10">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <MdShoppingBasket className="text-4xl text-[#E69B32]" />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white">
            Green<span className="text-[#E69B32]">Basket</span>
          </h1>

          <h2 className="mt-3 text-xl font-bold text-white">
            Welcome Back!
          </h2>

          <p className="mt-2 text-sm text-green-100">
            Login to continue shopping fresh groceries.
          </p>

        </div>

        {/* Form Section */}
        <div className="px-5 py-8 sm:px-10 sm:py-10">

          <form onSubmit={handleLoginButton} className="space-y-6">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#205D37]">
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-[#FAF9F2] px-4 transition focus-within:border-[#237A45] focus-within:ring-2 focus-within:ring-green-100">

                <FaEnvelope className="text-[#237A45]" />

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="example@gmail.com"
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#205D37]">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-[#FAF9F2] px-4 transition focus-within:border-[#237A45] focus-within:ring-2 focus-within:ring-green-100">

                <FaLock className="text-[#237A45]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="ml-2 text-gray-400 transition hover:text-[#237A45]"
                >
                  {showPassword ? (
                     <FiEye size={20} />
                  ): (
                    <FiEyeOff size={20} />
                   
                  )}
                </button>

              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-[#237A45] transition hover:text-[#E69B32]"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#237A45] py-4 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg"
            >
              Login
            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-xs font-semibold text-gray-400">
              OR LOGIN WITH
            </span>

            <div className="h-px flex-1 bg-gray-200" />

          </div>

          {/* Google Button */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-700 transition duration-300 hover:border-[#237A45] hover:bg-[#FAF9F2]"
          >
            <FaGoogle className="text-lg text-[#DB4437]" />
            Continue with Google
          </button>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}

            <Link
              href="/register"
              className="font-bold text-[#237A45] transition hover:text-[#E69B32]"
            >
              Register here
            </Link>
          </p>

        </div>

        {/* Footer */}
        <div className="border-t border-green-100 bg-[#FAF9F2] px-5 py-4 text-center">
          <p className="text-xs font-medium text-gray-500">
            Freshness at Your Doorstep | GreenBasket © 2026
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
