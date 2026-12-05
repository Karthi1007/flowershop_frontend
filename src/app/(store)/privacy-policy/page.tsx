import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-5xl font-bold text-maroon">Privacy policy</h1>
      <div className="prose-petal mt-8">
        <p>{site.name} respects your privacy. This page explains what we collect and why.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Your name, phone number, email and delivery address when you place an order or enquiry</li>
          <li>Order details such as products, delivery date and gift messages</li>
        </ul>
        <h2>How we use it</h2>
        <p>Only to process and deliver your orders, contact you about them and respond to enquiries. We never sell your information.</p>
        <h2>Contact</h2>
        <p>For any privacy request, email {site.email} or call {site.phone}.</p>
      </div>
    </div>
  );
}
