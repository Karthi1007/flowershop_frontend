// Every browser-side call to the Express API goes through this RTK Query service.
// (SEO pages – home, shop, collections, products, blog – are rendered on the server
// with cached fetches in src/lib/api.ts so Google sees the full content.)
import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { Category, Enquiry, Order, Paged, Product } from "@/lib/types";
import type { DeliveryQuote, DeliverySettings } from "@/lib/delivery";
import { logout, type SessionUser } from "./slices/authSlice";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

type RootLike = { auth: { token: string | null } };

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootLike).auth.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

/** Logs the user out automatically when the API says the session has expired. */
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, store, extra) => {
  const result = await rawBaseQuery(args, store, extra);
  if (result.error?.status === 401 && (store.getState() as RootLike).auth.token) store.dispatch(logout());
  return result;
};

/** Turn an RTK Query error into a friendly message. */
export function errorMessage(err: unknown, fallback = "Something went wrong. Please try again.") {
  if (!err) return "";
  const e = err as { status?: unknown; data?: { message?: string }; error?: string; message?: string };
  if (e.data?.message) return e.data.message;
  if (e.status === "FETCH_ERROR") return "Can’t reach the server. Please check your connection.";
  return e.error || e.message || fallback;
}

type AuthResponse = { token: string; user: SessionUser };
export type DashboardStats = {
  revenue: number; orderCount: number; pendingOrders: number; productCount: number; customers: number; newEnquiries: number;
  lowStock: { name: string; stock: number; slug: string }[];
  series: { date: string; revenue: number; orders: number }[];
  byStatus: { _id: string; count: number }[];
  topProducts: { _id: string; qty: number; revenue: number }[];
  recentOrders: Order[];
};

const qs = (o: Record<string, string | number | boolean | undefined>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== "" && v !== false) p.set(k, String(v));
  return p.toString();
};

/** After catalogue edits, ask Next.js to refresh the cached storefront pages. */
async function refreshStorefront(_arg: unknown, { queryFulfilled, getState }: { queryFulfilled: Promise<unknown>; getState: () => unknown }) {
  try {
    await queryFulfilled;
    const token = (getState() as RootLike).auth.token;
    await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  } catch {
    /* mutation failed or refresh not critical */
  }
}

export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Me", "Product", "Category", "Order", "MyOrder", "Enquiry", "Stats", "Delivery"],
  endpoints: (b) => ({
    // ── Auth ──────────────────────────────────────────
    login: b.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    register: b.mutation<AuthResponse, { name: string; email: string; phone?: string; password: string }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    me: b.query<{ user: SessionUser }, void>({ query: () => "/auth/me", providesTags: ["Me"] }),

    // ── Catalogue ─────────────────────────────────────
    getCategories: b.query<Category[], { all?: boolean } | void>({
      query: (a) => `/categories?${qs({ all: a?.all })}`,
      providesTags: ["Category"],
    }),
    createCategory: b.mutation<Category, Partial<Category>>({
      query: (body) => ({ url: "/categories", method: "POST", body }),
      invalidatesTags: ["Category"],
      onQueryStarted: refreshStorefront,
    }),
    updateCategory: b.mutation<Category, Partial<Category> & { _id: string }>({
      query: ({ _id, ...body }) => ({ url: `/categories/${_id}`, method: "PUT", body }),
      invalidatesTags: ["Category"],
      onQueryStarted: refreshStorefront,
    }),
    deleteCategory: b.mutation<{ ok: boolean }, string>({
      query: (id) => ({ url: `/categories/${id}`, method: "DELETE" }),
      invalidatesTags: ["Category"],
      onQueryStarted: refreshStorefront,
    }),

    getProducts: b.query<Paged<Product>, { all?: boolean; q?: string; page?: number; limit?: number; sort?: string; category?: string }>({
      query: (a) => `/products?${qs(a)}`,
      providesTags: ["Product"],
    }),
    getProductById: b.query<Product, string>({
      query: (id) => `/products/id/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Product", id }],
    }),
    saveProduct: b.mutation<Product, { id?: string | null; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: id ? `/products/${id}` : "/products", method: id ? "PUT" : "POST", body }),
      invalidatesTags: ["Product", "Category", "Stats"],
      onQueryStarted: refreshStorefront,
    }),
    deleteProduct: b.mutation<{ ok: boolean }, string>({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: ["Product", "Category", "Stats"],
      onQueryStarted: refreshStorefront,
    }),
    uploadImages: b.mutation<{ urls: string[] }, File[]>({
      query: (files) => {
        const fd = new FormData();
        files.forEach((f) => fd.append("images", f));
        return { url: "/uploads", method: "POST", body: fd };
      },
    }),

    // ── Orders ────────────────────────────────────────
    createOrder: b.mutation<Order, Record<string, unknown>>({
      query: (body) => ({ url: "/orders", method: "POST", body }),
      invalidatesTags: ["Order", "MyOrder", "Stats", "Product"],
    }),
    trackOrder: b.query<Order, { orderNumber: string; phone: string }>({
      query: (a) => `/orders/track?${qs(a)}`,
    }),
    myOrders: b.query<Order[], void>({ query: () => "/orders/mine", providesTags: ["MyOrder"] }),
    getOrders: b.query<Paged<Order>, { status?: string; q?: string; limit?: number }>({
      query: (a) => `/orders?${qs({ limit: 50, ...a })}`,
      providesTags: ["Order"],
    }),
    getOrder: b.query<Order, string>({ query: (id) => `/orders/${id}`, providesTags: (_r, _e, id) => [{ type: "Order", id }] }),
    updateOrder: b.mutation<Order, { id: string; status?: string; paymentStatus?: string; notes?: string }>({
      query: ({ id, ...body }) => ({ url: `/orders/${id}`, method: "PATCH", body }),
      invalidatesTags: (_r, _e, a) => ["Order", { type: "Order", id: a.id }, "Stats", "Product"],
    }),

    // ── Enquiries ─────────────────────────────────────
    createEnquiry: b.mutation<Enquiry, Record<string, unknown>>({
      query: (body) => ({ url: "/enquiries", method: "POST", body }),
      invalidatesTags: ["Enquiry", "Stats"],
    }),
    getEnquiries: b.query<Enquiry[], void>({ query: () => "/enquiries", providesTags: ["Enquiry"] }),
    updateEnquiry: b.mutation<Enquiry, { id: string; status: string }>({
      query: ({ id, ...body }) => ({ url: `/enquiries/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Enquiry", "Stats"],
    }),
    deleteEnquiry: b.mutation<{ ok: boolean }, string>({
      query: (id) => ({ url: `/enquiries/${id}`, method: "DELETE" }),
      invalidatesTags: ["Enquiry", "Stats"],
    }),

    // ── Dashboard ─────────────────────────────────────
    getStats: b.query<DashboardStats, void>({ query: () => "/dashboard/stats", providesTags: ["Stats"] }),

    // ── Delivery charges ──────────────────────────────
    getDeliverySettings: b.query<DeliverySettings, void>({ query: () => "/settings/delivery", providesTags: ["Delivery"] }),
    updateDeliverySettings: b.mutation<DeliverySettings, Partial<DeliverySettings>>({
      query: (body) => ({ url: "/settings/delivery", method: "PUT", body }),
      invalidatesTags: ["Delivery"],
      async onQueryStarted(arg, ctx) {
        // put the saved settings straight into the cache, then refresh the storefront pages
        ctx.queryFulfilled.then(({ data }) => ctx.dispatch(api.util.upsertQueryData("getDeliverySettings", undefined, data))).catch(() => {});
        await refreshStorefront(arg, ctx);
      },
    }),
    getDeliveryQuote: b.query<DeliveryQuote, { postalCode: string; subtotal?: number }>({
      query: (a) => `/delivery/quote?${qs(a)}`,
      providesTags: ["Delivery"],
      keepUnusedDataFor: 600,
    }),
  }),
});

export const {
  useLoginMutation, useRegisterMutation, useMeQuery,
  useGetCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation,
  useGetProductsQuery, useGetProductByIdQuery, useSaveProductMutation, useDeleteProductMutation, useUploadImagesMutation,
  useCreateOrderMutation, useLazyTrackOrderQuery, useMyOrdersQuery, useGetOrdersQuery, useGetOrderQuery, useUpdateOrderMutation,
  useCreateEnquiryMutation, useGetEnquiriesQuery, useUpdateEnquiryMutation, useDeleteEnquiryMutation,
  useGetStatsQuery,
  useGetDeliverySettingsQuery, useUpdateDeliverySettingsMutation, useGetDeliveryQuoteQuery, useLazyGetDeliveryQuoteQuery,
} = api;
