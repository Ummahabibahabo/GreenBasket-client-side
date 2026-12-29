import { requireRole } from "@/lib/core/server";
import React from "react";


const ManagerDashboardLayoutPage = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  await requireRole("manager");

  return <>{children}</>;
};

export default ManagerDashboardLayoutPage;