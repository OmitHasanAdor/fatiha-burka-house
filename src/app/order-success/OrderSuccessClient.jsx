"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FiCheckCircle } from "react-icons/fi";

function Content() {
  const params = useSearchParams();
  const id = params.get("id");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A1628] px-4 text-center">
      <FiCheckCircle className="h-14 w-14 text-[#C9B896]" />
      <h1 className="mt-4 font-serif text-2xl text-[#F5F0E6]">
        Order confirmed
      </h1>
      <p className="mt-2 max-w-sm text-sm text-[#F5F0E6]/55">
        Thank you. We will call you soon to confirm. Pay cash on delivery.
      </p>
      {id && (
        <p className="mt-3 rounded-full border border-[#1E2A44] bg-[#0B1A2E] px-4 py-1.5 text-xs text-[#C9B896]">
          Order ID: {id}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="rounded-xl bg-[#C9B896] px-5 py-2.5 text-sm font-semibold text-[#0A1628]"
        >
          Continue shopping
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-[#1E2A44] px-5 py-2.5 text-sm text-[#F5F0E6]/80"
        >
          Home
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessClient() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
        </div>
      }
    >
      <Content />
    </Suspense>
  );
}