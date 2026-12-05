import { Suspense } from "react";
import OrdersAdmin from "@/components/admin/OrdersAdmin";

export default function Page() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <OrdersAdmin />
    </Suspense>
  );
}
