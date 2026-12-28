
"use client";

import { Order } from "@/app/components/type";
import { editOrderUpdatePage } from "@/lib/action/manager";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiRefreshCw } from "react-icons/fi";
import { toast } from "react-toastify";

const ManageOrderStatus = ({ order }: { order: Order }) => {
  const [status, setStatus] = useState<Order["orderStatus"]>(
    order.orderStatus
  );

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const result = await editOrderUpdatePage(order._id, status);

    console.log("manager orderStatus", result);

    if (result.success) {
      toast.success("Order status updated successfully!");
      router.refresh();
    } else {
      toast.error(result.message || "Failed to update order status");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4"
    >
      <label
        htmlFor={`status-${order._id}`}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        Update Order Status
      </label>

      <select
        id={`status-${order._id}`}
        name="StatusUpdate"
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as Order["orderStatus"])
        }
        disabled={loading}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed"
      >
        <option value="Pending">Pending</option>
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <button
        type="submit"
        disabled={loading || status === order.orderStatus}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        <FiRefreshCw className={loading ? "animate-spin" : ""} />

        {loading ? "Updating..." : "Update Status"}
      </button>
    </form>
  );
};

export default ManageOrderStatus;
