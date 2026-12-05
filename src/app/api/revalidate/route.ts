import { revalidateTag } from "next/cache";

const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Called by the admin dashboard after catalogue changes so the storefront updates immediately.
export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (!auth) return Response.json({ message: "Unauthorized" }, { status: 401 });
  const me = await fetch(`${API}/auth/me`, { headers: { authorization: auth } }).catch(() => null);
  const data = me?.ok ? await me.json() : null;
  if (data?.user?.role !== "admin") return Response.json({ message: "Forbidden" }, { status: 403 });
  revalidateTag("catalog", "max");
  return Response.json({ revalidated: true });
}
