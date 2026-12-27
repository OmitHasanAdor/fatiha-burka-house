const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    // Next.js: list pages can revalidate; details often no-store
    cache: options.cache ?? "no-store",
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data.message || data.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return data;
}

function adminHeaders() {
  const secret = process.env.NEXT_PUBLIC_ADMIN_SECRET || process.env.ADMIN_SECRET;
  return secret ? { "x-admin-secret": secret } : {};
}

// ─────────────────────────────────────────
// PRODUCTS (public)
// ─────────────────────────────────────────

/**
 * query: { category, subcategory, featured, new, bestseller, search, sort, limit, page }
 * returns: array of products
 */
export async function getProducts(query = {}) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  const qs = params.toString();
  const data = await request(`/products${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });

  // backend returns { products, total, page, ... }
  if (Array.isArray(data)) return data;
  return data.products || [];
}

/** Full list response with pagination meta */
export async function getProductsPage(query = {}) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const qs = params.toString();
  return request(`/products${qs ? `?${qs}` : ""}`, { cache: "no-store" });
}

export async function getProductBySlug(slug) {
  if (!slug) return null;
  return request(`/products/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });
}

// ─────────────────────────────────────────
// PRODUCTS (admin)
// ─────────────────────────────────────────

export async function createProduct(body) {
  return request("/products", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function updateProduct(id, body) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function deleteProduct(id) {
  return request(`/products/${id}`, {
    method: "DELETE",
    headers: adminHeaders(),
  });
}

// ─────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────

/** Checkout — public */
export async function createOrder(payload) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** Admin list: { status, phone, page, limit } */
export async function getOrders(params = {}) {
  const q = new URLSearchParams();
  if (params.status) q.set("status", params.status);
  if (params.email) q.set("email", params.email);
  if (params.limit) q.set("limit", String(params.limit));
  if (params.page) q.set("page", String(params.page));

  const qs = q.toString();
  return request(`/orders${qs ? `?${qs}` : ""}`, { cache: "no-store" });
}

export async function getOrderById(orderId) {
  if (!orderId) return null;
  return request(`/orders/${encodeURIComponent(orderId)}`, {
    cache: "no-store",
  });
}

export async function updateOrderStatus(id, status) {
  return request(`/orders/${id}/status`, {
    method: "PATCH",
    headers: adminHeaders(),
    body: JSON.stringify({ status }),
  });
}

// ─────────────────────────────────────────
// ADMIN STATS
// ─────────────────────────────────────────

export async function getAdminStats() {
  return request("/admin/stats", {
    headers: adminHeaders(),
    cache: "no-store",
  });
}

export async function getCustomers(params = {}) {
  const q = new URLSearchParams();
  if (params.limit) q.set("limit", String(params.limit));
  const qs = q.toString();
  return request(`/customers${qs ? `?${qs}` : ""}`, { cache: "no-store" });
}