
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
  console.log(user)
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [regularPrice, setRegularPrice] = useState<number | "">("");
  const [discountPercentage, setDiscountPercentage] = useState<number | "">("");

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
      : "";

  // Image Preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be less than 5MB");
        e.target.value = "";
        setImagePreview(null);
        return;
      }

      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Remove Image
  const handleRemoveImage = () => {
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

    if (regularPrice === "" || regularPrice <= 0) {
      alert("Please enter a valid regular price");
      return;
    }

    if (
      discountPercentage !== "" &&
      (discountPercentage < 0 || discountPercentage > 100)
    ) {
      alert("Discount must be between 0 and 100%");
      return;
    }

    const formData = new FormData(e.currentTarget);

    // Get Image File
    const imageFile = formData.get("image") as File;

    if (!imageFile || imageFile.size === 0) {
      alert("Please select a product image");
      return;
    }

    // Prepare Image FormData
    const imageData = new FormData();
    imageData.append("image", imageFile);

    // Upload Image to ImgBB
    const result = await uploadImage(imageData);

    if (!result.success) {
      alert(result.message);
      return;
    }

    // Get Image URL
    const image = result.url;

    // Product Data
  const productData: Product = {
  productName: formData.get("productName") as string,
  storeName: formData.get("storeName") as string,
    category: formData.get("category") as string,
  
  regularPrice,
  discountPercentage,
  discountedPrice,
  unit: formData.get("unit") as string,
  stockQuantity: Number(formData.get("stockQuantity")),
  description: formData.get("description") as string,
    image,
  managerID: user?.id as string,
  managerName: user?.name as string,
  managerEmail: user?.email as string,
    managerImage: user?.image as string,
    createdAt: new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year:"numeric"
    }),
};

    const response = await addProduct(productData);

    if (response) {
      toast.success(`${productData.productName} successfully added.`);
      router.push("/dashboard/manager/my-store");
    }
    console.log(response)
  };
 
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Add New Product
        </h1>

        <p className="text-gray-500 mt-2">
          Add a new grocery product to your store inventory.
        </p>
      </div>

      <form
        onSubmit={handleAddBtn}
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-8 space-y-6"
      >

        {/* Product Image */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Product Image
          </label>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center">

            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Product Preview"
                  className="w-48 h-48 object-cover rounded-xl border border-gray-200"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute -top-3 -right-3 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full"
                >
                  <MdClose className="text-xl" />
                </button>

                <p className="text-sm text-green-700 font-semibold mt-3">
                  Image Selected Successfully
                </p>
              </div>
            ) : (
              <>
                <MdOutlineAddPhotoAlternate className="text-5xl text-green-700 mb-3" />

                <p className="font-semibold text-gray-700">
                  Upload Product Image
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  PNG, JPG or WEBP (Max 5MB)
                </p>
              </>
            )}

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="mt-4 text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-100 file:text-green-700 file:font-semibold"
            />
          </div>
        </div>

        {/* Product Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Name
          </label>

          <input
            type="text"
            name="productName"
            placeholder="Enter product name"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
          />
        </div>

        {/* Store & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Store Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineStore className="text-lg text-green-700" />
              Store Name
            </label>

            <input
              type="text"
              name="storeName"
              placeholder="Enter store name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineCategory className="text-lg text-green-700" />
              Category
            </label>

            <select
              name="category"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            >
              <option value="">Select category</option>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Regular Price */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlinePayments className="text-lg text-green-700" />
              Regular Price (৳)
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
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          {/* Discount Percentage */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineDiscount className="text-lg text-green-700" />
              Discount Percentage (%)
              <span className="text-xs text-gray-400 font-normal">
                (Optional)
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
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          {/* Discounted Price */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlinePayments className="text-lg text-green-700" />
              Discounted Price (৳)
            </label>

            <input
              type="number"
              name="discountedPrice"
              value={discountedPrice ?? ""}
              placeholder="Automatically calculated"
              readOnly
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none bg-gray-100 text-green-700 font-semibold cursor-not-allowed"
            />

           {discountedPrice !== "" && regularPrice !== "" && (
  <p className="text-sm text-green-700 mt-2">
    You save ৳
    {(regularPrice - discountedPrice).toFixed(2)}
  </p>
)}
          </div>

          {/* Product Unit */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineScale className="text-lg text-green-700" />
              Product Unit
            </label>

            <select
              name="unit"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            >
              <option value="">Select unit</option>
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
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineInventory2 className="text-lg text-green-700" />
              Stock Quantity
            </label>

            <input
              type="number"
              name="stockQuantity"
              min="0"
              step="0.01"
              placeholder="Enter stock quantity"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <MdOutlineDescription className="text-lg text-green-700" />
            Product Description
          </label>

          <textarea
            name="description"
            rows={5}
            placeholder="Write a description about your product..."
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 resize-none"
          />
        </div>

        {/* Submit Button */}
      <div className="flex justify-center pt-3">
  <button
    type="submit"
    className="w-full md:w-auto px-8 py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg transition-colors"
  >
    <span className="flex items-center justify-center gap-2">
      <MdOutlineAddPhotoAlternate className="text-xl" />
      Add Product
    </span>
  </button>
</div>

      </form>
    </div>
  );
};

export default AddProductPage;
