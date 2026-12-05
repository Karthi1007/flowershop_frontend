"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { API_URL, api, refreshStorefront, session } from "@/lib/client-api";
import type { Category } from "@/lib/types";
import { Card, PageTitle } from "@/components/admin/ui";

const blank = { name: "", slug: "", tagline: "", description: "", image: "", metaTitle: "", metaDescription: "", keywords: "", order: 0, isActive: true };

export default function CategoriesAdmin() {
  const [cats, setCats] = useState<Category[]>([]);
  const [edit, setEdit] = useState<(typeof blank & { _id?: string }) | null>(null);
  const [error, setError] = useState("");

  const load = () => api<Category[]>("/categories?all=true").then(setCats);
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    setError("");
    const body = { ...edit, keywords: edit.keywords.split(",").map((s) => s.trim()).filter(Boolean), order: Number(edit.order) };
    try {
      await api(edit._id ? `/categories/${edit._id}` : "/categories", { method: edit._id ? "PUT" : "POST", json: body });
      setEdit(null);
      load();
      refreshStorefront();
    } catch (err) {
      setError((err as Error).message);
    }
  }
  async function remove(c: Category) {
    if (!confirm(`Delete category “${c.name}”?`)) return;
    try {
      await api(`/categories/${c._id}`, { method: "DELETE" });
      load();
      refreshStorefront();
    } catch (err) {
      alert((err as Error).message);
    }
  }
  async function upload(file?: File) {
    if (!file || !edit) return;
    const fd = new FormData();
    fd.append("images", file);
    const res = await fetch(`${API_URL}/uploads`, { method: "POST", body: fd, headers: { Authorization: `Bearer ${session.token}` } });
    const data = await res.json();
    if (res.ok) setEdit({ ...edit, image: data.urls[0] });
    else setError(data.message);
  }

  return (
    <>
      <PageTitle title="Categories" subtitle="Collections shown in the menu and on the homepage" action={<button onClick={() => setEdit({ ...blank })} className="btn btn-primary">+ New category</button>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cats.map((c) => (
          <Card key={c._id} className="flex gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-cream">{c.image && <Image src={c.image} alt="" fill unoptimized className="object-cover" />}</div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl font-bold text-maroon">{c.name}</p>
              <p className="text-xs text-ink/50">/collections/{c.slug} · {c.productCount} products {c.isActive ? "" : "· hidden"}</p>
              <div className="mt-2 flex gap-2 text-sm">
                <button className="font-medium text-maroon hover:underline" onClick={() => setEdit({ ...blank, ...c, keywords: (c.keywords || []).join(", "), order: c.order || 0, isActive: c.isActive ?? true, tagline: c.tagline || "", description: c.description || "", image: c.image || "", metaTitle: c.metaTitle || "", metaDescription: c.metaDescription || "" })}>Edit</button>
                <button className="text-kumkum hover:underline" onClick={() => remove(c)}>Delete</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setEdit(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="font-display text-3xl font-bold text-maroon">{edit._id ? "Edit category" : "New category"}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="text-sm font-medium">Name *</span><input required className="input mt-1" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></label>
              <label><span className="text-sm font-medium">URL slug</span><input className="input mt-1" value={edit.slug} onChange={(e) => setEdit({ ...edit, slug: e.target.value })} placeholder="auto from name" /></label>
            </div>
            <label className="block"><span className="text-sm font-medium">Tagline</span><input className="input mt-1" value={edit.tagline} onChange={(e) => setEdit({ ...edit, tagline: e.target.value })} /></label>
            <label className="block"><span className="text-sm font-medium">Description (shown on collection page)</span><textarea rows={3} className="input mt-1" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></label>
            <div className="flex items-center gap-4">
              <div className="relative size-16 overflow-hidden rounded-xl bg-cream">{edit.image && <Image src={edit.image} alt="" fill unoptimized className="object-cover" />}</div>
              <label className="btn btn-outline cursor-pointer text-sm text-maroon"><input type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />Upload image</label>
            </div>
            <label className="block"><span className="text-sm font-medium">Meta title</span><input className="input mt-1" value={edit.metaTitle} onChange={(e) => setEdit({ ...edit, metaTitle: e.target.value })} /></label>
            <label className="block"><span className="text-sm font-medium">Meta description</span><textarea rows={2} className="input mt-1" value={edit.metaDescription} onChange={(e) => setEdit({ ...edit, metaDescription: e.target.value })} /></label>
            <label className="block"><span className="text-sm font-medium">Keywords</span><input className="input mt-1" value={edit.keywords} onChange={(e) => setEdit({ ...edit, keywords: e.target.value })} /></label>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm"><span>Sort order</span><input type="number" className="input w-20" value={edit.order} onChange={(e) => setEdit({ ...edit, order: Number(e.target.value) })} /></label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-5 accent-maroon" checked={edit.isActive} onChange={(e) => setEdit({ ...edit, isActive: e.target.checked })} /> Visible</label>
            </div>
            {error && <p role="alert" className="text-sm text-kumkum">{error}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEdit(null)} className="btn btn-outline text-maroon">Cancel</button>
              <button className="btn btn-primary">Save</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
