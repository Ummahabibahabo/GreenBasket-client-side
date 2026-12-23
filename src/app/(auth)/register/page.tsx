
"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FaGoogle,
  FaUser,
  FaEnvelope,
  FaImage,
  FaLock,
  FaStore,
} from "react-icons/fa";
import { MdShoppingBasket } from "react-icons/md";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
const router=useRouter()
  // Register Function
  const handleRegisterButton =async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const user = Object.fromEntries(
      formData.entries()
    ) as {
      name: string;
      email: string;
      password: string;
      image: string;
      role: string;
    };
    console.log("user", user);
    const { data, error } = await authClient.signUp.email({
      ...user,
           callbackURL: "/"
    })
    if (data) { 
      console.log(data)
      toast.success(`${user.name} user successfully register!! `)
    router.push("/login")
    }
    if (error) { 
      console.log(error)
    }
    // Name Validation
    if (!user.name.trim()) {
      alert("Please enter your name");
      return;
    }

    // Email Validation
    if (!user.email.trim()) {
      alert("Please enter your email");
      return;
    }

    // Password Validation
    if (user.password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    if (!/[A-Z]/.test(user.password)) {
      alert("Password must contain at least one uppercase letter");
      return;
    }

    if (!/[a-z]/.test(user.password)) {
      alert("Password must contain at least one lowercase letter");
      return;
    }

    // Role Validation
    if (!user.role) {
      alert("Please select your account type");
      return;
    }

    // All Validation Successful
    console.log(user);
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#FAF9F2] px-4 py-10">

      <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl">

        {/* Header */}
        <div className="bg-[#205D37] px-6 py-8 text-center sm:px-10">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <MdShoppingBasket className="text-4xl text-[#E69B32]" />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white">
            Green<span className="text-[#E69B32]">Basket</span>
          </h1>

          <h2 className="mt-3 text-xl font-bold text-white">
            Create Your Account
          </h2>

          <p className="mt-2 text-sm text-green-100">
            Join our community and enjoy fresh groceries at your doorstep.
          </p>
        </div>

        {/* Form Section */}
        <div className="px-5 py-8 sm:px-10 sm:py-10">

          <form
            onSubmit={handleRegisterButton}
            className="space-y-6"
          >

            {/* Two Column Fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#205D37]">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 bg-[#FAF9F2] px-4 transition focus-within:border-[#237A45] focus-within:ring-2 focus-within:ring-green-100">

                  <FaUser className="text-[#237A45]" />

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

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

              {/* Photo URL */}
              <div>
                <label className="mb-2 block text-sm font-bold text-[#205D37]">
                  Profile Photo URL
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 bg-[#FAF9F2] px-4 transition focus-within:border-[#237A45] focus-within:ring-2 focus-within:ring-green-100">

                  <FaImage className="text-[#237A45]" />

                  <input
                    type="url"
                    name="image"
                    placeholder="Enter photo URL"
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
                    minLength={6}
                    placeholder="Create password"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  />

                  {/* Password Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="ml-2 text-gray-400 transition hover:text-[#237A45]"
                  >
                    {showPassword ? (
                      <FiEye size={20} />
                     
                    ) : (
                       <FiEyeOff size={20} />
                    )}
                  </button>

                </div>
              </div>

            </div>

            {/* Password Information */}
            <div className="rounded-xl border border-green-100 bg-[#E5F1E7] px-4 py-3">

              <p className="text-xs font-semibold leading-6 text-[#205D37]">
                Password requirements:
              </p>

              <ul className="grid grid-cols-1 gap-1 text-xs text-gray-600 sm:grid-cols-3">
                <li>✓ At least 6 characters</li>
                <li>✓ One uppercase letter</li>
                <li>✓ One lowercase letter</li>
              </ul>

            </div>

            {/* Role Selection */}
            <div>

              <label className="mb-3 block text-sm font-bold text-[#205D37]">
                Select Your Account Type
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* Normal User */}
                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-[#237A45] bg-[#E5F1E7] p-4 transition hover:shadow-md">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#237A45]">
                    <FaUser size={21} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-[#205D37]">
                      Normal User
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Shop and order groceries
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="role"
                    value="user"
                    required
                    className="h-4 w-4 accent-[#237A45]"
                  />

                </label>

                {/* Store Manager */}
                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-gray-200 bg-[#FAF9F2] p-4 transition hover:border-[#237A45] hover:shadow-md">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#E69B32]">
                    <FaStore size={21} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-[#205D37]">
                      Store Manager
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Manage your grocery store
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="role"
                    value="manager"
                    className="h-4 w-4 accent-[#237A45]"
                  />

                </label>

              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#237A45] py-4 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#174D2D] hover:shadow-lg"
            >
              Create Account
            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-xs font-semibold text-gray-400">
              OR SIGN UP WITH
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

          {/* Login Link */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Already have an account?{" "}

            <Link
              href="/login"
              className="font-bold text-[#237A45] transition hover:text-[#E69B32]"
            >
              Login here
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

export default RegisterPage;
