import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth"; // ← tomader project e auth.js jei path e ase, seta use koro

/**
 * Role guard — Fatiha Burka House Admin
 * - Guest (no login) → /signin
 * - Buyer (logged in but role !== "admin") → /unauthorized
 * - Only role === "admin" → access allowed
 *
 * Note: Normal users cart/wishlist localStorage e rakhe, login lage na.
 * Sign-in mainly admin er jonno.
 */
export async function requireRole(requiredRole = "admin") {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Login nai → admin page e ashte dile signin e pathao
  if (!session?.user) {
    redirect("/signin");
  }

  // Better Auth additionalFields.role (default "buyer")
  const role = session.user.role || "buyer";

  // Admin na hole unauthorized
  if (role !== requiredRole) {
    console.warn(
      `Access Denied. Required: ${requiredRole}, Found: ${role} (user: ${session.user.email})`
    );
    redirect("/unauthorized");
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role,
  };
}