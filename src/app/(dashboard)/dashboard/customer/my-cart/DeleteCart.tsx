"use client";

import { Cart } from "@/app/components/type";
import { FiTrash2 } from "react-icons/fi";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { deleteCartPage } from "@/lib/action/customer";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const DeleteCartPage = ({ item }: { item: Cart }) => {
  const router = useRouter();

  const handleCartDelete = async () => {
    const result = await deleteCartPage(item);

    console.log("Delete Cart:", result);

    if (result.deletedCount === 1) {
      toast.success(`${item.productName} deleted successfully!`);
      router.refresh();
    } else {
      toast.error("Cart item could not be deleted!");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger
  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
  aria-label="Remove product"
>
  <FiTrash2 size={19} />
</AlertDialogTrigger>

      <AlertDialogContent className="rounded-2xl max-w-md">
        <AlertDialogHeader>
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
            <FiTrash2 className="text-red-500" size={26} />
          </div>

          <AlertDialogTitle className="text-center text-xl font-bold">
            Remove from Cart?
          </AlertDialogTitle>

          <AlertDialogDescription className="text-center">
            Are you sure you want to remove{" "}
            <span className="font-semibold text-gray-900">
              {item.productName}
            </span>{" "}
            from your shopping cart?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex gap-2 sm:justify-center">
          <AlertDialogCancel className="rounded-lg">
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleCartDelete}
            className="rounded-lg bg-red-500 hover:bg-red-600 text-white"
          >
            Remove
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteCartPage;