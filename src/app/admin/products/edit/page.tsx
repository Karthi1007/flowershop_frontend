import { Suspense } from "react";
import ProductForm from "@/components/admin/ProductForm";

export default function EditProductPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ProductForm />
    </Suspense>
  );
}
