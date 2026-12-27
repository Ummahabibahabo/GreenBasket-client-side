
"use client";

import { ProfileUser, User } from "@/app/components/type";
import React, { useState } from "react";
import {
  FiEdit2,
  FiUser,
  FiMail,
  FiShield,
} from "react-icons/fi";

import {
  MdOutlineAddPhotoAlternate,
  MdClose,
} from "react-icons/md";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/action/uploadImage";

import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const UpdateProfilePage = ({ user }: { user:ProfileUser }) => {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState(user.name || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    user.image || null
  );

  // Dialog Change
  const handleDialogChange = (value: boolean) => {
    setOpen(value);

    if (value) {
      setName(user.name || "");
      setImagePreview(user.image || null);
      setImageFile(null);
    }
  };

  // Image Preview
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Remove Image
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);

    const imageInput = document.querySelector(
      'input[name="image"]'
    ) as HTMLInputElement;

    if (imageInput) {
      imageInput.value = "";
    }
  };

  // Update Profile
  const handleUpdateProfile = async () => {
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    let imageUrl = user.image || "";

    // Upload Image
    if (imageFile) {
      const imageData = new FormData();
      imageData.append("image", imageFile);

      const imageResult = await uploadImage(imageData);

      if (!imageResult.success) {
        toast.error(
          imageResult.message || "Image upload failed."
        );
        return;
      }

      imageUrl = imageResult.url;
    }

    // Prepare Update Data
    const updateData: {
      name: string;
      image?: string;
    } = {
      name: name.trim(),
    };

    if (imageFile) {
      updateData.image = imageUrl;
    }

    // Update Better Auth User
    const { error } = await authClient.updateUser(updateData);

    if (error) {
      toast.error(error.message || "Profile update failed.");
      return;
    }

    toast.success("Profile updated successfully!");

    setOpen(false);

    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger className="flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#168f76]">
        <FiEdit2 size={16} />
        Edit Profile
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border border-gray-200 bg-white p-0 dark:border-white/10 dark:bg-[#172b29] sm:max-w-[500px]">

        {/* Header */}
        <div className="bg-gradient-to-r from-[#123D32] to-[#168f76] px-6 py-7 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">
              Update Your Profile
            </DialogTitle>

            <DialogDescription className="mt-2 text-sm text-white/80">
              Update your profile information and profile picture.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-6 px-6 py-6">

          {/* Profile Image */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Profile Image
            </label>

            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center dark:border-white/20">

              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Profile Preview"
                    className="h-48 w-48 rounded-xl border border-gray-200 object-cover dark:border-white/10"
                  />

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute -right-3 -top-3 rounded-full bg-red-500 p-1.5 text-white transition-colors hover:bg-red-600"
                  >
                    <MdClose className="text-xl" />
                  </button>

                  <p className="mt-3 text-sm font-semibold text-green-700 dark:text-green-400">
                    Image Selected Successfully
                  </p>
                </div>
              ) : (
                <>
                  <MdOutlineAddPhotoAlternate className="mb-3 text-5xl text-green-700 dark:text-green-400" />

                  <p className="font-semibold text-gray-700 dark:text-gray-200">
                    Upload Profile Image
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    PNG, JPG or WEBP (Max 5MB)
                  </p>
                </>
              )}

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                className="mt-4 text-sm text-gray-500 file:mr-3 file:rounded-lg file:border-0 file:bg-green-100 file:px-4 file:py-2 file:font-semibold file:text-green-700 dark:file:bg-green-900/30 dark:file:text-green-400"
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Full Name
            </label>

            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#168f76]" />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all focus:border-[#168f76] focus:ring-2 focus:ring-[#168f76]/10 dark:border-white/10 dark:bg-[#243b38] dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Email Address
            </label>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="email"
                value={user.email || ""}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-[#1b302e] dark:text-gray-400"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Account Role
            </label>

            <div className="relative">
              <FiShield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={user.role || "Manager"}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-[#1b302e] dark:text-gray-400"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

            <DialogClose asChild>
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/10 dark:text-gray-300 dark:hover:border-emerald-400/30 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
              >
                <MdClose size={17} />
                Cancel
              </button>
            </DialogClose>

            <button
              type="button"
              onClick={handleUpdateProfile}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123D32] to-[#168f76] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#168f76] hover:to-[#15A1BF] hover:shadow-xl"
            >
              <FiEdit2 size={17} />
              Save Changes
            </button>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfilePage;
