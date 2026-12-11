import { Suspense } from "react";
import { requireRole } from "@/lib/require-role"; // path adjust koro
import DashboardLayout from "@/components/DashboardLayout";

export const metadata = {
  title: {
    template: "%s | Fatiha Burka House Admin",
    default: "Admin Dashboard",
  },
  description:
    "Fatiha Burka House admin panel — manage products, orders and customers.",
  robots: { index: false, follow: false },
};

async function AdminShell({ children }) {
  const user = await requireRole("admin");

  return (
    <DashboardLayout
      role="admin"
      userName={user.name}
      userEmail={user.email}
    >
      {children}
    </DashboardLayout>
  );
}

function AdminFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
        <p className="text-sm font-medium tracking-wide text-[#F5F0E6]/80">
          Checking access...
        </p>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<AdminFallback />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}