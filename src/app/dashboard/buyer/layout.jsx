import { Suspense } from "react";
import { requireRole } from "@/lib/require-role";
import DashboardLayout from "@/components/DashboardLayout";

export const metadata = {
  title: {
    template: "%s | My Account",
    default: "My Account",
  },
  robots: { index: false, follow: false },
};

async function BuyerShell({ children }) {
  // buyer OR admin both can open account area
  const user = await requireRole("buyer");

  return (
    <DashboardLayout
      role={user.role}
      userName={user.name}
      userEmail={user.email}
    >
      {children}
    </DashboardLayout>
  );
}

function Fallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
    </div>
  );
}

export default function BuyerLayout({ children }) {
  return (
    <Suspense fallback={<Fallback />}>
      <BuyerShell>{children}</BuyerShell>
    </Suspense>
  );
}