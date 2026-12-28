"use client";

import { Order } from "@/app/components/type";
import { FiXCircle } from "react-icons/fi";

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

import { Button } from "@/components/ui/button";
import { deleteCustomerOrder } from "@/lib/action/customer";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const CancelOrderPage = ({ order }: { order: Order }) => {
    const router = useRouter();
const handleCancelOrder = async () => {
  const result = await deleteCustomerOrder(order);

  console.log("Delete result:", result);

  if (result?.deletedCount > 0) {
    const productNames = order.items
      .map((item) => item.productName)
      .join(", ");

    toast.success(`${productNames} order deleted successfully!`);

    router.refresh();
  } else {
    toast.error("Failed to delete order");
  }
};

  return (
    <div>
      {order.orderStatus !== "Delivered" &&
        order.orderStatus !== "Cancelled" && (
          <AlertDialog>
            <AlertDialogTrigger>
              <Button
                type="button"
                variant="outline"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
              >
                <FiXCircle />
                Cancel Order
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent className="rounded-2xl">
              <AlertDialogHeader>
                <div className="flex justify-center mb-3">
                  <FiXCircle className="text-red-500 text-5xl" />
                </div>

                <AlertDialogTitle className="text-center text-xl">
                  Cancel This Order?
                </AlertDialogTitle>

                <AlertDialogDescription className="text-center">
                  Are you sure you want to cancel this order?

                  <span className="block mt-2 font-semibold text-gray-800 dark:text-gray-200">
                    Order ID: {order.orderNumber}
                  </span>

                  <span className="block mt-2">
                    This action may not be reversible.
                  </span>
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter className="flex gap-2 sm:justify-center">
                <AlertDialogCancel className="rounded-xl">
                  No, Keep Order
                </AlertDialogCancel>

                <AlertDialogAction
                  onClick={handleCancelOrder}
                  className="rounded-xl bg-red-600 text-white hover:bg-red-700"
                >
                  Yes, Cancel Order
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
    </div>
  );
};

export default CancelOrderPage;