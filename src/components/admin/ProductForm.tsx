"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { API_URL, api, refreshStorefront, session } from "@/lib/client-api";
import type { Category, Product } from "@/lib/types";
import { Card, PageTitle } from "./ui";

const list = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

const blank = {
  name: "", category: "", price: "", mrp: "", stock: "50", shortDescription: "", description: "",
  flowers: "", occasions: "", color: "", size: "", images: [] as string[],
  isActive: true, isFeatured: false, isBestSeller: false, metaTitle: "", metaDescription: "", keywords: "",
};

export default function ProductForm() {
  const id = useSearchParams().get("id");
  const router = useRouter();
  const [cats, setCats] = useState<Category[]>([]);
  const [f, setF] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Category[]>("/categories?all=true").then((c) => {
      setCats(c);
      setF((prev) => (prev.category ? prev : { ...prev, category: c[0]?._id || "" }));
    });
    if (id)
      api<Product>(`/products/id/${id}`).then((p) =>
        setF({
          name: p.name, category: typeof p.category === "string" ? p.category : p.category._id, price: String(p.price), mrp: p.mrp ? String(p.mrp) : "",
          stock: String(p.stock), shortDescription: p.shortDescription || "", description: p.description || "",
          flowers: p.flowers.join(", "), occasions: p.occasions.join(", "), color: p.color || "", size: p.size || "", images: p.images,
          isActive: p.isActive ?? true, isFeatured: !!p.isFeatured, isBestSeller: !!p.isBestSeller,
          metaTitle: p.metaTitle || "", metaDescription: p.metaDescription || "", keywords: (p.keywords || []).join(", "),
        })
      );
  }, [id]);

  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((file) => fd.append("images", file));
      const res = await fetch(`${API_URL}/uploads`, { method: "POST", body: fd, headers: { Authorization: `Bearer ${session.token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setF((prev) => ({ ...prev, images: [...prev.images, ...data.urls] }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const body = {
      ...f, price: Number(f.price), mrp: f.mrp ? Number(f.mrp) : undefined, stock: Number(f.stock),
      flowers: list(f.flowers), occasions: list(f.occasions), keywords: list(f.keywords),
    };
    try {
      await api(id ? `/products/${id}` : "/products", { method: id ? "PUT" : "POST", json: body });
      await refreshStorefront();
      router.push("/admin/products");
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const metaLen = (f.metaDescription || f.shortDescription).length;

  return (
    <form onSubmit={save}>
      <PageTitle
        title={id ? "Edit product" : "New product"}
        action={
          <div className="flex gap-2">
            <Link href="/admin/products" className="btn btn-outline text-maroon">Cancel</Link>
            <button disabled={busy} className="btn btn-primary">{busy ? "Saving…" : "Save product"}</button>
          </div>
        }
      />
      {error && <p role="alert" className="mb-4 rounded-xl bg-kumkum/10 p-3 text-kumkum">{error}</p>}
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card className="space-y-4">
            <label className="block"><span className="text-sm font-medium">Product name *</span><input required className="input mt-1" value={f.name} onChange={set("name")} placeholder="e.g. Royal Rose & Jasmine Kalyana Malai" /></label>
            <label className="block"><span className="text-sm font-medium">Short description</span><textarea rows={2} maxLength={300} className="input mt-1" value={f.shortDescription} onChange={set("shortDescription")} /></label>
            <label className="block"><span className="text-sm font-medium">Full description</span><textarea rows={7} className="input mt-1" value={f.description} onChange={set("description")} placeholder="Leave a blank line between paragraphs" /></label>
          </Card>
          <Card>
            <h2 className="font-semibold text-maroon-deep">Photos</h2>
            <p className="text-sm text-ink/50">The first photo is the main image. Square or 4:5 photos look best. JPG/PNG/WEBP up to 5 MB.</p>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {f.images.map((src, i) => (
                <div key={src} className="group relative aspect-square overflow-hidden rounded-xl bg-cream ring-1 ring-maroon/10">
                  <Image src={src} alt="" fill unoptimized className="object-cover" />
                  {i === 0 && <span className="absolute left-1 top-1 rounded bg-maroon px-1.5 text-[10px] text-ivory">Main</span>}
                  <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/50 p-1 opacity-0 transition group-hover:opacity-100">
                    <button type="button" className="px-1 text-xs text-white" onClick={() => setF({ ...f, images: [src, ...f.images.filter((x) => x !== src)] })}>★ Main</button>
                    <button type="button" className="px-1 text-xs text-white" onClick={() => setF({ ...f, images: f.images.filter((x) => x !== src) })}>✕</button>
                  </div>
                </div>
              ))}
              <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed border-maroon/20 text-center text-sm text-ink/50 hover:border-marigold">
                <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => upload(e.target.files)} />
                {uploading ? "Uploading…" : "+ Add photos"}
              </label>
            </div>
          </Card>
          <Card className="space-y-4">
            <h2 className="font-semibold text-maroon-deep">SEO (Google search)</h2>
            <label className="block"><span className="text-sm font-medium">Meta title</span><input className="input mt-1" value={f.metaTitle} onChange={set("metaTitle")} placeholder={f.name ? `${f.name} – Buy Online` : ""} /></label>
            <label className="block">
              <span className="text-sm font-medium">Meta description</span>
              <textarea rows={2} className="input mt-1" value={f.metaDescription} onChange={set("metaDescription")} placeholder="Defaults to the short description" />
              <span className={`text-xs ${metaLen > 160 ? "text-kumkum" : "text-ink/50"}`}>{metaLen}/160 characters</span>
            </label>
            <label className="block"><span className="text-sm font-medium">Keywords (comma separated)</span><input className="input mt-1" value={f.keywords} onChange={set("keywords")} placeholder="wedding garland, rose malai" /></label>
            <div className="rounded-xl bg-cream/60 p-4 text-sm">
              <p className="text-xs text-ink/50">Google preview</p>
              <p className="mt-1 truncate text-lg text-[#1a0dab]">{f.metaTitle || `${f.name || "Product name"} – Buy Online`} | Petals World</p>
              <p className="line-clamp-2 text-ink/70">{f.metaDescription || f.shortDescription || "Your description appears here."}</p>
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="space-y-4">
            <label className="block"><span className="text-sm font-medium">Category *</span>
              <select required className="input mt-1" value={f.category} onChange={set("category")}>
                {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label><span className="text-sm font-medium">Price (S$) *</span><input required type="number" min="0" step="0.01" className="input mt-1" value={f.price} onChange={set("price")} /></label>
              <label><span className="text-sm font-medium">Was price (S$)</span><input type="number" min="0" step="0.01" className="input mt-1" value={f.mrp} onChange={set("mrp")} /></label>
            </div>
            <label className="block"><span className="text-sm font-medium">Stock (daily capacity)</span><input type="number" min="0" className="input mt-1" value={f.stock} onChange={set("stock")} /></label>
          </Card>
          <Card className="space-y-4">
            <label className="block"><span className="text-sm font-medium">Flowers used</span><input className="input mt-1" value={f.flowers} onChange={set("flowers")} placeholder="Rose, Jasmine" /></label>
            <label className="block"><span className="text-sm font-medium">Occasions</span><input className="input mt-1" value={f.occasions} onChange={set("occasions")} placeholder="Wedding, Pooja" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label><span className="text-sm font-medium">Colour</span><input className="input mt-1" value={f.color} onChange={set("color")} /></label>
              <label><span className="text-sm font-medium">Size</span><input className="input mt-1" value={f.size} onChange={set("size")} placeholder="4 ft" /></label>
            </div>
          </Card>
          <Card className="space-y-3">
            {([["isActive", "Visible on website"], ["isFeatured", "Show on homepage"], ["isBestSeller", "Bestseller badge"]] as const).map(([k, l]) => (
              <label key={k} className="flex items-center justify-between">
                <span className="text-sm font-medium">{l}</span>
                <input type="checkbox" checked={f[k]} onChange={set(k)} className="size-5 accent-maroon" />
              </label>
            ))}
          </Card>
        </div>
      </div>
    </form>
  );
}
