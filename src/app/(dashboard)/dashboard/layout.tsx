
import DashboardNavbar from "./DashboardNavbar";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { User } from "@/app/components/type";

const DashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F9F6] dark:bg-[#111C14]">

      {/* Dashboard Navbar */}
      <DashboardNavbar user={session.user as User} />

      {/* Dashboard Content */}
      <main className="w-full flex-1 p-4 md:p-8">
        {children}
      </main>

    </div>
  );
};

export default DashboardLayout;
