import type { Metadata } from "next";
import Account from "./Account";

export const metadata: Metadata = { title: "My Account", robots: { index: false, follow: false } };

export default function Page() {
  return <Account />;
}
