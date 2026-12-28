
"use client";

import { Product } from "@/app/components/type";
import { addProduct } from "@/lib/action/manager";
import { uploadImage } from "@/lib/action/uploadImage";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  MdOutlineAddPhotoAlternate,
  MdOutlineInventory2,
  MdOutlineStore,
  MdOutlineCategory,
  MdOutlineScale,
  MdOutlinePayments,
  MdOutlineDiscount,
  MdOutlineDescription,
  MdClose,
} from "react-icons/md";
import { toast } from "react-toastify";

const AddProductPage = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [regularPrice, setRegularPrice] = useState<number | "">("");
  const [discountPercentage, setDiscountPercentage] = useState<number | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  // Calculate Discounted Price
  const discountedPrice =
    regularPrice !== "" &&
    discountPercentage !== "" &&
    discountPercentage > 0 &&
    discountPercentage <= 100
      ? Number(
          ((regularPrice * (100 - discountPercentage)) / 100).toFixed(2)
        )
      : regularPrice !== ""
        ? regularPrice
        : "";

  // Image Preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        e.target.value = "";
        setImagePreview(null);
        return;
      }

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Remove Image
  const handleRemoveImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview(null);

    const imageInput = document.querySelector(
      'input[name="image"]'
    ) as HTMLInputElement;

    if (imageInput) {
      imageInput.value = "";
    }
  };

  // Add Product
  const handleAddBtn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (regularPrice === "" || regularPrice <= 0) {
      toast.error("Please enter a valid regular price");
      return;
    }

    if (
      discountPercentage !== "" &&
      (discountPercentage < 0 || discountPercentage > 100)
    ) {
      toast.error("Discount must be between 0 and 100%");
      return;
    }

    if (!user) {
      toast.error("Please login first");
      return;
    }

    const formData = new FormData(e.currentTarget);

    // Get Image File
    const imageFile = formData.get("image") as File;

    if (!imageFile || imageFile.size === 0) {
      toast.error("Please select a product image");
      return;
    }

    // Get Stock Quantity
    const stockQuantity = Number(formData.get("stockQuantity"));

    if (!Number.isFinite(stockQuantity) || stockQuantity < 0) {
      toast.error("Please enter a valid stock quantity");
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload Image
      const imageData = new FormData();
      imageData.append("image", imageFile);

      const result = await uploadImage(imageData);

      if (!result.success || !result.url) {
        toast.error(result.message || "Image upload failed");
        return;
      }

      // Get Image URL
      const image = result.url;

      // Calculate Stock Status
      const stockStatus =
        stockQuantity <= 0
          ? "Out of Stock"
          : stockQuantity <= 10
            ? "Low Stock"
            : "Available Stock";

      // Product Data
      const productData: Product = {
        productName: formData.get("productName") as string,
        storeName: formData.get("storeName") as string,
        category: formData.get("category") as string,

        regularPrice,
        discountPercentage:
          discountPercentage === "" ? 0 : discountPercentage,
        discountedPrice,
        unit: formData.get("unit") as string,

        stockQuantity,
        soldQuantity: 0,
        stockStatus,

        description: formData.get("description") as string,
        image,

        managerID: user.id as string,
        managerName: user.name as string,
        managerEmail: user.email as string,
        managerImage: user.image as string,

        createdAt: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };

      // Save Product
      const response = await addProduct(productData);

      if (response?.success) {
        toast.success(`${productData.productName} successfully added.`);
        router.push("/dashboard/manager/my-store");
        router.refresh();
      } else {
        toast.error(response?.message || "Product add failed!");
      }
    } catch (error) {
      console.error("Add Product Error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-green-500 dark:focus:ring-green-900/40";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 transition-colors duration-300 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Add New Product
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Add a new grocery product to your store inventory.
          </p>
        </div>

        <form
          onSubmit={handleAddBtn}
          className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-colors duration-300 md:p-8 dark:border-gray-800 dark:bg-gray-900"
        >

          {/* Product Image */}
          <div>
            <label className={labelStyle}>
              Product Image
            </label>

            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors dark:border-gray-700 dark:bg-gray-800/50">

              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Product Preview"
                    className="h-48 w-48 rounded-xl border border-gray-200 object-cover dark:border-gray-700"
                  />

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute -right-3 -top-3 rounded-full bg-red-500 p-1.5 text-white transition hover:bg-red-600"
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
                    Upload Product Image
                  </p>

                  <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
                    PNG, JPG or WEBP (Max 5MB)
                  </p>
                </>
              )}

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                className="mt-4 max-w-full text-sm text-gray-500 file:mr-3 file:rounded-lg file:border-0 file:bg-green-100 file:px-4 file:py-2 file:font-semibold file:text-green-700 hover:file:bg-green-200 dark:text-gray-400 dark:file:bg-green-900/40 dark:file:text-green-400 dark:hover:file:bg-green-900/60"
              />
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className={labelStyle}>
              Product Name
            </label>

            <input
              type="text"
              name="productName"
              placeholder="Enter product name"
              required
              className={inputStyle}
            />
          </div>

          {/* Store & Category */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Store Name */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlineStore className="text-lg text-green-700 dark:text-green-400" />
                  Store Name
                </span>
              </label>

              <input
                type="text"
                name="storeName"
                placeholder="Enter store name"
                required
                className={inputStyle}
              />
            </div>

            {/* Category */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlineCategory className="text-lg text-green-700 dark:text-green-400" />
                  Category
                </span>
              </label>

              <select
                name="category"
                required
                defaultValue=""
                className={inputStyle}
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Dairy">Dairy & Eggs</option>
                <option value="Meat & Fish">Meat & Fish</option>
                <option value="Grains">Rice, Grains & Pulses</option>
                <option value="Beverages">Beverages</option>
                <option value="Snacks">Snacks & Biscuits</option>
                <option value="Cooking Essentials">Cooking Essentials</option>
                <option value="Bakery">Bakery</option>
                <option value="Frozen Foods">Frozen Foods</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>

          {/* Price & Unit */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Regular Price */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlinePayments className="text-lg text-green-700 dark:text-green-400" />
                  Regular Price (৳)
                </span>
              </label>

              <input
                type="number"
                name="regularPrice"
                min="0.01"
                step="0.01"
                value={regularPrice}
                onChange={(e) =>
                  setRegularPrice(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                placeholder="Enter regular price"
                required
                className={inputStyle}
              />
            </div>

            {/* Discount Percentage */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlineDiscount className="text-lg text-green-700 dark:text-green-400" />
                  Discount Percentage (%)
                  <span className="text-xs font-normal text-gray-400">
                    (Optional)
                  </span>
                </span>
              </label>

              <input
                type="number"
                name="discountPercentage"
                min="0"
                max="100"
                step="1"
                value={discountPercentage}
                onChange={(e) =>
                  setDiscountPercentage(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                placeholder="Enter discount percentage"
                className={inputStyle}
              />
            </div>

            {/* Discounted Price */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlinePayments className="text-lg text-green-700 dark:text-green-400" />
                  Discounted Price (৳)
                </span>
              </label>

              <input
                type="number"
                name="discountedPrice"
                value={discountedPrice}
                placeholder="Automatically calculated"
                readOnly
                className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 font-semibold text-green-700 outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-green-400"
              />

              {discountedPrice !== "" && regularPrice !== "" && (
                <p className="mt-2 text-sm text-green-700 dark:text-green-400">
                  You save ৳
                  {(regularPrice - discountedPrice).toFixed(2)}
                </p>
              )}
            </div>

            {/* Product Unit */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlineScale className="text-lg text-green-700 dark:text-green-400" />
                  Product Unit
                </span>
              </label>

              <select
                name="unit"
                required
                defaultValue=""
                className={inputStyle}
              >
                <option value="" disabled>
                  Select unit
                </option>
                <option value="Kg">Kg</option>
                <option value="Gram">Gram</option>
                <option value="Liter">Liter</option>
                <option value="Milliliter">Milliliter</option>
                <option value="Piece">Piece</option>
                <option value="Packet">Packet</option>
                <option value="Dozen">Dozen</option>
                <option value="Bottle">Bottle</option>
                <option value="Box">Box</option>
                <option value="Pack">Pack</option>
                <option value="Jar">Jar</option>
              </select>
            </div>

            {/* Stock Quantity */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <MdOutlineInventory2 className="text-lg text-green-700 dark:text-green-400" />
                  Stock Quantity
                </span>
              </label>

              <input
                type="number"
                name="stockQuantity"
                min="0"
                step="0.01"
                placeholder="Enter stock quantity"
                required
                className={inputStyle}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelStyle}>
              <span className="flex items-center gap-2">
                <MdOutlineDescription className="text-lg text-green-700 dark:text-green-400" />
                Product Description
              </span>
            </label>

            <textarea
              name="description"
              rows={5}
              placeholder="Write a description about your product..."
              required
              className={`${inputStyle} resize-none`}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-green-700 px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto dark:bg-green-600 dark:hover:bg-green-500"
            >
              <span className="flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Adding Product...
                  </>
                ) : (
                  <>
                    <MdOutlineAddPhotoAlternate className="text-xl" />
                    Add Product
                  </>
                )}
              </span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProductPage;
