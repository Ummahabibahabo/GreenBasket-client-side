
"use client";

import { Product } from "@/app/components/type";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import { deleteProductPage } from "@/lib/action/manager";
import { FiTrash2, FiAlertTriangle } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const DeletePage = ({ product }: { product: Product }) => {
  const router = useRouter();

  const handleDeleteButton = async () => {
    const result = await deleteProductPage(product);

    console.log("deletePage", result);

    if (result) {
      toast.success(`${product.productName} successfully deleted!`);
      router.refresh();
    } else {
      toast.error("Product delete failed!");
    }
  };

  return (
    <AlertDialog>
      {/* Delete Button */}
      <AlertDialogTrigger
        className="group flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-3 py-2.5 text-xs font-semibold text-red-600 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:shadow-md active:scale-95 sm:w-auto sm:min-w-[100px] sm:px-4 sm:text-sm dark:border-red-900/50 dark:bg-gray-900 dark:text-red-400 dark:hover:bg-red-950/40"
      >
        <FiTrash2 className="text-base transition-transform duration-200 group-hover:scale-110" />
        <span>Delete</span>
      </AlertDialogTrigger>

      {/* Confirmation Dialog */}
      <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl border-0 bg-white p-4 sm:p-6 dark:bg-gray-900">

        <AlertDialogHeader className="items-center text-center">
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl text-red-600 sm:h-16 sm:w-16 sm:text-3xl dark:bg-red-950/50 dark:text-red-400">
            <FiAlertTriangle />
          </div>

          <AlertDialogTitle className="text-lg font-bold text-gray-900 sm:text-xl dark:text-white">
            Delete Product?
          </AlertDialogTitle>

          <AlertDialogDescription className="text-xs leading-6 text-gray-500 sm:text-sm dark:text-gray-400">
            Are you sure you want to delete this product? This action cannot
            be undone.
          </AlertDialogDescription>

          {/* Product Information */}
          <div className="mt-3 w-full rounded-xl border border-gray-100 bg-gray-50 p-3 text-left sm:p-4 dark:border-gray-700 dark:bg-gray-800">
            <p className="break-words text-sm font-semibold text-gray-800 dark:text-white">
              {product.productName}
            </p>

            <p className="mt-1 break-words text-xs text-gray-500 dark:text-gray-400">
              {product.storeName}
            </p>

            <p className="mt-2 text-sm font-bold text-green-700 dark:text-green-400">
              ৳{product.discountedPrice} / {product.unit}
            </p>
          </div>
        </AlertDialogHeader>

        {/* Responsive Action Buttons */}
        <AlertDialogFooter className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">

          <AlertDialogCancel className="mt-0 w-full rounded-xl px-5 py-3 font-semibold sm:w-auto dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
            Cancel
          </AlertDialogCancel>

          <button
            type="button"
            onClick={handleDeleteButton}
            className="flex w-full items-center justify-center rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 active:scale-95 sm:w-auto"
          >
            <FiTrash2 className="mr-2" />
            Delete Product
          </button>

        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePage;
