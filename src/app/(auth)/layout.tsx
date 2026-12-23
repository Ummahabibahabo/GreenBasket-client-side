import type { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F2]">
      {children}
    </div>
  );
};

export default AuthLayout;