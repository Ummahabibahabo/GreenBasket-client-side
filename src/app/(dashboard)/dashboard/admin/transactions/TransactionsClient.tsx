
"use client";

import { useState } from "react";

type Transaction = {
  transactionId: string;
  orderNumbers: string[];
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  paymentStatus: string;
  paymentTime: string | null;
  orderCount: number;
};

const TransactionsClient = ({
  transactions,
}: {
  transactions: Transaction[];
}) => {
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredTransactions = transactions.filter((transaction) => {
    if (filterStatus === "All") return true;

    return transaction.paymentStatus === filterStatus;
  });

  const totalTransactions = transactions.length;

  const paidTransactions = transactions.filter(
    (item) => item.paymentStatus === "Paid"
  ).length;

  const unpaidTransactions = transactions.filter(
    (item) => item.paymentStatus === "Unpaid"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Manage Transactions
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage all customer payment transactions.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Transactions</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {totalTransactions}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Paid Transactions</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            {paidTransactions}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Unpaid Transactions</p>
          <h2 className="mt-2 text-2xl font-bold text-red-500">
            {unpaidTransactions}
          </h2>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border bg-white p-4 sm:flex-row sm:items-center">
        <h2 className="font-semibold text-gray-700">
          All Payment Transactions
        </h2>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-green-500"
        >
          <option value="All">All Transactions</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-5 py-4">Transaction ID</th>
              <th className="px-5 py-4">Order Number</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Payment Status</th>
              <th className="px-5 py-4">Payment Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.transactionId}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {transaction.transactionId}
                  </td>

                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      {transaction.orderNumbers.map((orderNumber) => (
                        <p
                          key={orderNumber}
                          className="text-xs text-gray-600"
                        >
                          {orderNumber}
                        </p>
                      ))}
                      <p className="text-xs font-medium text-gray-400">
                        {transaction.orderCount} Order(s)
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {transaction.customerName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {transaction.customerEmail}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    ৳{transaction.totalAmount.toLocaleString("en-BD")}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        transaction.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {transaction.paymentStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {transaction.paymentTime
                      ? new Date(
                          transaction.paymentTime
                        ).toLocaleDateString("en-GB")
                      : "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsClient;
