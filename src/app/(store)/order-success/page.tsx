import type { Metadata } from "next";
import OrderSuccess from "./OrderSuccess";

export const metadata: Metadata = { title: "Order placed", robots: { index: false, follow: false } };

export default function Page() {
  return <OrderSuccess />;
}
