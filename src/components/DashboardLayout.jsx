"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client"; // path adjust koro

const navItems = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/products", label: "Products", icon: Package },
  { href: "/dashboard/admin/products/new", label: "Add Product", icon: PlusCircle },
  { href: "/dashboard/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/admin/customers", label: "Customers", icon: Users },
];

export default function DashboardLayout({ children, role, userName, userEmail }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/signin");
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-[#F5F0E6]">
      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#1E2A44] bg-[#0A1628]">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-md hover:bg-[#132038]"
        >
          <Menu className="h-6 w-6 text-[#F5F0E6]" />
        </button>
        <div className="text-center">
          <p className="text-lg font-serif tracking-widest text-[#F5F0E6]">
            FATIHA
          </p>
          <p className="text-[10px] tracking-[0.25em] text-[#C9B896] uppercase">
            Admin
          </p>
        </div>
        <div className="w-10" />
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-40 w-64 bg-[#0B1A2E] border-r border-[#1E2A44]
            transform transition-transform duration-300 ease-in-out
            lg:translate-x-0 lg:static lg:inset-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {/* Logo area */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-[#1E2A44]">
            <div>
              <h1 className="font-serif text-2xl tracking-wider text-[#F5F0E6]">
                FATIHA
              </h1>
              <p className="text-[10px] tracking-[0.3em] text-[#C9B896] mt-0.5 uppercase">
                Burka House · Admin
              </p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded hover:bg-[#132038]"
            >
              <X className="h-5 w-5 text-[#F5F0E6]/70" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="px-3 py-6 space-y-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard/admin" &&
                  item.href !== "/dashboard/admin/products" &&
                  pathname.startsWith(item.href));

              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-[#132038] text-[#F5F0E6] border border-[#C9B896]/30"
                        : "text-[#F5F0E6]/70 hover:bg-[#132038] hover:text-[#F5F0E6]"
                    }
                  `}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isActive ? "text-[#C9B896]" : "text-[#F5F0E6]/50"
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User info + logout */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#1E2A44]">
            <div className="px-3 mb-3">
              <p className="text-sm font-medium text-[#F5F0E6] truncate">
                {userName || "Admin"}
              </p>
              <p className="text-xs text-[#F5F0E6]/50 truncate">
                {userEmail}
              </p>
              <span className="inline-block mt-1.5 text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-[#C9B896]/15 text-[#C9B896] border border-[#C9B896]/25">
                {role}
              </span>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-[#F5F0E6]/70 hover:bg-[#1E2A44] hover:text-[#F5F0E6] transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 min-h-screen lg:ml-0">
          <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}