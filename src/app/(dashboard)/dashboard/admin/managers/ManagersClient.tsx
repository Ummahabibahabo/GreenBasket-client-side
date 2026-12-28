
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { updateManagerStatus } from "@/lib/action/manager";
import { Manager } from "@/app/components/type";

import {
  FiUser,
  FiMail,
  FiCheckCircle,
  FiXCircle,
  FiPower,
  FiSearch,
  FiUsers,
  FiRefreshCw,
} from "react-icons/fi";

const ManagersClient = ({
  managers,
}: {
  managers: Manager[];
}) => {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState("");

  // Search Manager
  const filteredManagers = managers.filter((manager) =>
    `${manager.name} ${manager.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Total Managers
  const totalManagers = managers.length;

  // Active Managers
  const activeManagers = managers.filter(
    (manager) => manager.isActive !== false
  ).length;

  // Deactivated Managers
  const deactiveManagers = managers.filter(
    (manager) => manager.isActive === false
  ).length;

  // Activate / Deactivate Function (Without Try Catch)
  const handleStatusChange = async (manager: Manager) => {
    const newStatus = manager.isActive === false;

    setLoadingId(manager._id);

    const result = await updateManagerStatus(
      manager._id,
      newStatus
    );

    if (result.success) {
      toast.success(
        newStatus
          ? "Manager activated successfully!"
          : "Manager deactivated successfully!"
      );

      router.refresh();
    } else {
      toast.error(
        result.message || "Failed to update manager status!"
      );
    }

    setLoadingId("");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-gray-950">

      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-8 w-1 rounded-full bg-emerald-500" />

          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Administration
          </p>
        </div>

        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
          Manage Store Managers
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
          Manage, monitor and control all registered store managers.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {/* Total Managers */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                Total Managers
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-800 dark:text-white">
                {totalManagers}
              </h2>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FiUsers size={25} />
            </div>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-gray-800">
            All registered store managers
          </p>
        </div>

        {/* Active Managers */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                Active Managers
              </p>

              <h2 className="mt-3 text-3xl font-bold text-emerald-600">
                {activeManagers}
              </h2>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <FiCheckCircle size={25} />
            </div>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-gray-800">
            Currently active accounts
          </p>
        </div>

        {/* Deactivated Managers */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                Deactivated Managers
              </p>

              <h2 className="mt-3 text-3xl font-bold text-red-500">
                {deactiveManagers}
              </h2>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <FiXCircle size={25} />
            </div>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-gray-800">
            Currently deactivated accounts
          </p>
        </div>
      </div>

      {/* Manager List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">

        {/* List Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              All Store Managers
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              View and manage manager accounts.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <FiUsers size={17} />
            {filteredManagers.length} Managers
          </div>
        </div>

        {/* Search */}
        <div className="border-b border-slate-100 p-5 dark:border-gray-800">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-500 dark:border-gray-700 dark:bg-gray-800">
            <FiSearch className="text-slate-400" size={19} />

            <input
              type="text"
              placeholder="Search manager by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white"
            />
          </div>
        </div>

        {/* Manager List */}
        {filteredManagers.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiUser
              size={40}
              className="mx-auto mb-3 text-slate-300"
            />

            <h3 className="font-semibold text-slate-700 dark:text-white">
              No Manager Found
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Try searching with another name or email.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-gray-800">
            {filteredManagers.map((manager) => {
              const isActive = manager.isActive !== false;
              const isLoading = loadingId === manager._id;

              return (
                <div
                  key={manager._id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-gray-800/50"
                >
                  {/* Manager Information */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-emerald-50 text-emerald-600 dark:border-gray-700 dark:bg-emerald-500/10">
                      {manager.image ? (
                        <img
                          src={manager.image}
                          alt={manager.name || "Manager"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <FiUser size={25} />
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white">
                        {manager.name || "No Name"}
                      </h3>

                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400">
                        <FiMail size={14} />
                        {manager.email}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive
                              ? "bg-emerald-500"
                              : "bg-red-500"
                          }`}
                        />

                        <span
                          className={`text-xs font-semibold ${
                            isActive
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-red-500"
                          }`}
                        >
                          {isActive ? "Active" : "Deactivated"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleStatusChange(manager)}
                    disabled={isLoading}
                    className={`flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                      isActive
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <FiRefreshCw className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <FiPower size={16} />
                        {isActive ? "Deactivate" : "Activate"}
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-center text-xs text-slate-400">
          Store Manager Management • Admin Dashboard
        </p>
      </div>
    </div>
  );
};

export default ManagersClient;
