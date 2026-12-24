"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  FiMenu,
  FiX,
  FiShoppingBag,
  FiHeart,
  FiSearch,
  FiUser,
  FiLogOut,
  FiLayout,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

function useLocalCount(key, mode = "length") {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(key);
        const list = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(list)) {
          setCount(0);
          return;
        }
        if (mode === "qty") {
          setCount(list.reduce((s, i) => s + (Number(i.qty) || 1), 0));
        } else {
          setCount(list.length);
        }
      } catch {
        setCount(0);
      }
    };

    read();
    window.addEventListener("storage", read);
    window.addEventListener("fatiha-cart-updated", read);
    window.addEventListener("fatiha-wishlist-updated", read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("fatiha-cart-updated", read);
      window.removeEventListener("fatiha-wishlist-updated", read);
    };
  }, [key, mode]);

  return count;
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/products" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);
  const inputRef = useRef(null);
  const accountRef = useRef(null);

  const cartCount = useLocalCount("fatiha-cart", "qty");
  const wishCount = useLocalCount("fatiha-wishlist", "length");

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = user?.role || "buyer";
  const isAdmin = role === "admin";
  const isLoggedIn = Boolean(user);

  const accountHref = isAdmin ? "/dashboard/admin" : "/dashboard/buyer";

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  useEffect(() => {
    setSearchOpen(false);
    setOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Admin / buyer dashboard e store navbar hide
  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setOpen(false);
    router.push(`/products?search=${encodeURIComponent(q)}`);
  };

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      setAccountOpen(false);
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const iconBtn = (active) =>
    `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition sm:h-10 sm:w-10 ${
      active
        ? "bg-[#132038] text-[#C9B896]"
        : "text-[#F5F0E6]/70 hover:bg-[#132038] hover:text-[#F5F0E6]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1E2A44] bg-[#0A1628]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group shrink-0">
          <span className="font-serif text-xl tracking-wider text-[#F5F0E6] transition group-hover:text-white sm:text-2xl">
            FATIHA
          </span>
          <span className="-mt-0.5 hidden text-[9px] tracking-[0.25em] text-[#C9B896] uppercase sm:block">
            Burka House
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap px-3 py-2 text-sm font-medium text-[#F5F0E6]/70 transition hover:text-[#F5F0E6]"
              >
                <span className={active ? "text-[#F5F0E6]" : ""}>
                  {link.name}
                </span>
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[#C9B896]"
                    initial={{ width: "70%" }}
                    animate={{ width: "40%" }}
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={iconBtn(searchOpen)}
            aria-label="Search"
          >
            {searchOpen ? (
              <FiX className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            ) : (
              <FiSearch className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            )}
          </button>

          <Link
            href="/wishlist"
            className={`relative ${iconBtn(pathname === "/wishlist")}`}
            aria-label="Wishlist"
          >
            <FiHeart
              className={`h-[18px] w-[18px] sm:h-5 sm:w-5 ${
                pathname === "/wishlist" ? "fill-current" : ""
              }`}
            />
            {mounted && wishCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9B896] px-1 text-[9px] font-bold text-[#0A1628]">
                {wishCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className={`relative ${iconBtn(pathname === "/cart")}`}
            aria-label="Cart"
          >
            <FiShoppingBag className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            {mounted && cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9B896] px-1 text-[9px] font-bold text-[#0A1628]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account — desktop */}
          <div className="relative hidden sm:block" ref={accountRef}>
            {!mounted || isPending ? (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#C9B896]/50">
                <FiUser className="h-5 w-5" />
              </span>
            ) : isLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  className={iconBtn(accountOpen)}
                  aria-label="Account"
                >
                  <FiUser className="h-5 w-5" />
                </button>
                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-[#1E2A44] bg-[#0B1A2E] py-1 shadow-xl"
                    >
                      <p className="truncate border-b border-[#1E2A44] px-3 py-2 text-xs text-[#F5F0E6]/60">
                        {user?.email || user?.name}
                      </p>

                      <Link
                        href={accountHref}
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#F5F0E6] hover:bg-[#132038]"
                      >
                        <FiLayout className="h-4 w-4 text-[#C9B896]" />
                        {isAdmin ? "Admin dashboard" : "My account"}
                      </Link>

                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
                      >
                        <FiLogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link
                href="/signin"
                className={iconBtn(false)}
                aria-label="Sign in"
              >
                <FiUser className="h-5 w-5" />
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden ${iconBtn(open)}`}
            aria-label="Menu"
          >
            {open ? (
              <FiX className="h-5 w-5" />
            ) : (
              <FiMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#1E2A44] bg-[#0B1A2E]"
          >
            <form
              onSubmit={handleSearch}
              className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3"
            >
              <FiSearch className="h-5 w-5 text-[#C9B896]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search burka, abaya..."
                className="flex-1 bg-transparent text-sm text-[#F5F0E6] outline-none placeholder:text-[#F5F0E6]/40"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#C9B896] px-4 py-1.5 text-sm font-medium text-[#0A1628] transition hover:bg-[#d4c4a8]"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-[#1E2A44] bg-[#0B1A2E] lg:hidden"
          >
            <nav className="flex flex-col space-y-1 px-4 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive(link.href)
                      ? "bg-[#132038] text-[#F5F0E6]"
                      : "text-[#F5F0E6]/70 hover:bg-[#132038] hover:text-[#F5F0E6]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="my-2 border-t border-[#1E2A44]" />

              {isLoggedIn ? (
                <>
                  <Link
                    href={accountHref}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#F5F0E6] hover:bg-[#132038]"
                  >
                    <FiLayout className="h-4 w-4 text-[#C9B896]" />
                    {isAdmin ? "Admin dashboard" : "My account"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      handleSignOut();
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
                  >
                    <FiLogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/signin"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#F5F0E6] hover:bg-[#132038]"
                >
                  <FiUser className="h-4 w-4 text-[#C9B896]" />
                  Sign In
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}