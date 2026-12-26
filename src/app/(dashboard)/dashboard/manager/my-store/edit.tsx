
"use client";

import { Product } from "@/app/components/type";
import { FiEdit, FiImage, FiX } from "react-icons/fi";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import React, { useState } from "react";
import { uploadImage } from "@/lib/action/uploadImage";
import { editProductPage } from "@/lib/action/manager";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const EditPage = ({ product }: { product: Product }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Price State
  const [regularPrice, setRegularPrice] = useState<number | "">(
    product.regularPrice
  );

  const [discountPercentage, setDiscountPercentage] = useState<number | "">(
    product.discountPercentage
  );

  const router = useRouter();

  // Calculate Discounted Price
  const discountedPrice =
    regularPrice !== "" &&
    discountPercentage !== "" &&
    discountPercentage >= 0 &&
    discountPercentage <= 100
      ? Number(
          (
            regularPrice -
            (regularPrice * discountPercentage) / 100
          ).toFixed(2)
        )
      : "";

  // Image Change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be less than 5 MB");
        e.target.value = "";
        setImagePreview(null);
        return;
      }

      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Remove Selected Image
  const handleRemoveImage = () => {
    setImagePreview(null);

    const imageInput = document.querySelector(
      'input[name="image"]'
    ) as HTMLInputElement;

    if (imageInput) {
      imageInput.value = "";
    }
  };

  // Edit Product
  const handleEditBtn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    // Get Image File
    const imageFile = formData.get("image") as File;

    // Previous Image
    let image = product.image;

    // Upload New Image Only If Selected
    if (imageFile && imageFile.size > 0) {
      const imageData = new FormData();
      imageData.append("image", imageFile);

      const imageResult = await uploadImage(imageData);

      if (!imageResult.success) {
        toast.error(imageResult.message);
        return;
      }

      image = imageResult.url;
    }

    // Get Price
    const regularPrice = Number(formData.get("regularPrice"));

    const discountPercentage = Number(
      formData.get("discountPercentage") || 0
    );

    // Calculate Discounted Price
    const discountedPrice = Number(
      (
        regularPrice -
        (regularPrice * discountPercentage) / 100
      ).toFixed(2)
    );

    // Updated Product Data
    const updateProduct: Product = {
      ...product,
      productName: formData.get("productName") as string,
      category: formData.get("category") as string,
      unit: formData.get("unit") as string,
      regularPrice,
      discountPercentage,
      discountedPrice,
      stockQuantity: Number(formData.get("stockQuantity")),
      storeName: formData.get("storeName") as string,
      image,
      description: formData.get("description") as string,
    };

    console.log(updateProduct);

    const result = await editProductPage(updateProduct);

    console.log("editProduct", result);

    if (result?.modifiedCount > 0) {
      toast.success(
        `${updateProduct.productName} successfully updated!`
      );

      router.push("/dashboard/manager/my-store");
    } else if (result?.matchedCount > 0) {
      toast.info("No changes were made to the product.");
    } else {
      toast.error("Product update failed!");
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-200">
        <FiEdit />
        Edit
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl border-0 bg-white p-0 dark:bg-gray-900 sm:max-w-2xl">

        {/* Header */}
        <div className="border-b border-gray-100 bg-green-50 px-5 py-5 dark:border-gray-800 dark:bg-gray-800 sm:px-7">
          <DialogHeader>
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-xl text-green-700">
              <FiEdit />
            </div>

            <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">
              Edit Product
            </DialogTitle>

            <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">
              Update your product information below.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Form */}
        <form
          onSubmit={handleEditBtn}
          className="space-y-5 px-5 py-6 sm:px-7"
        >

          {/* Product Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Product Name
            </label>

            <input
              type="text"
              name="productName"
              defaultValue={product.productName}
              placeholder="Enter product name"
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Category and Unit */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
                Category
              </label>

              <select
                name="category"
                defaultValue={product.category}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              >
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Dairy">Dairy</option>
                <option value="Meat">Meat</option>
                <option value="Fish">Fish</option>
                <option value="Bakery">Bakery</option>
                <option value="Beverages">Beverages</option>
                <option value="Others">Others</option>
              </select>
            </div>

            {/* Unit */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
                Unit
              </label>

              <select
                name="unit"
                defaultValue={product.unit}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              >
                <option value="Kg">Kg</option>
                <option value="Gram">Gram</option>
                <option value="Piece">Piece</option>
                <option value="Dozen">Dozen</option>
                <option value="Liter">Liter</option>
                <option value="Pack">Pack</option>
              </select>
            </div>
          </div>

          {/* Price and Discount */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Regular Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
                Regular Price (৳)
              </label>

              <input
                type="number"
                name="regularPrice"
                value={regularPrice}
                onChange={(e) =>
                  setRegularPrice(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                min="0.01"
                step="0.01"
                placeholder="Enter regular price"
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
            </div>

            {/* Discount */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
                Discount (%)
              </label>

              <input
                type="number"
                name="discountPercentage"
                value={discountPercentage}
                onChange={(e) =>
                  setDiscountPercentage(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                min="0"
                max="100"
                step="1"
                placeholder="Enter discount percentage"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
            </div>

            {/* Discounted Price */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
                Discounted Price (৳)
              </label>

              <input
                type="number"
                value={discountedPrice}
                readOnly
                placeholder="Discounted price"
                className="w-full rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 outline-none dark:border-green-900 dark:bg-gray-800 dark:text-green-400"
              />
            </div>
          </div>

          {/* Stock */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Stock Quantity
            </label>

            <input
              type="number"
              name="stockQuantity"
              defaultValue={product.stockQuantity}
              min="0"
              step="0.01"
              placeholder="Enter stock quantity"
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Store Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Store Name
            </label>

            <input
              type="text"
              name="storeName"
              defaultValue={product.storeName}
              placeholder="Enter store name"
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Product Image */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Product Image
            </label>

            <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-5 transition hover:border-green-500 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex flex-col items-center justify-center text-center">

                <FiImage className="mb-3 text-3xl text-green-600" />

                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Upload Product Image
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  PNG, JPG or JPEG (Maximum 5 MB)
                </p>

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-4 w-full max-w-xs text-sm text-gray-500 file:mr-3 file:rounded-lg file:border-0 file:bg-green-100 file:px-4 file:py-2 file:font-semibold file:text-green-800 hover:file:bg-green-200"
                />

                {/* Image Preview */}
                <div className="relative mt-5 w-40">
                  <img
                    src={imagePreview || product.image}
                    alt="Product Preview"
                    className="h-32 w-40 rounded-xl border object-cover"
                  />

                  {imagePreview && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute -right-2 -top-2 rounded-full bg-red-500 p-2 text-white shadow-md transition hover:bg-red-600"
                    >
                      <FiX />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
              Product Description
            </label>

            <textarea
              rows={4}
              name="description"
              defaultValue={product.description}
              placeholder="Write product description..."
              required
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 dark:border-gray-800 sm:flex-row sm:justify-end">

            <DialogClose className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
              <FiX />
              Cancel
            </DialogClose>

            <button
              type="submit"
              className="rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Update Product
            </button>

          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditPage;
