export type Category = {
  _id: string;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  order?: number;
  isActive?: boolean;
  productCount?: number;
};

export type Product = {
  _id: string;
  name: string;
  slug: string;
  category: Pick<Category, "_id" | "name" | "slug"> | string;
  shortDescription?: string;
  description?: string;
  price: number;
  mrp?: number;
  images: string[];
  flowers: string[];
  occasions: string[];
  color?: string;
  size?: string;
  stock: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isActive?: boolean;
  rating?: number;
  reviewCount?: number;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type Paged<T> = { items: T[]; total: number; page: number; pages: number };

export type OrderStatus = "pending" | "confirmed" | "preparing" | "out-for-delivery" | "delivered" | "cancelled";

export type Order = {
  _id: string;
  orderNumber: string;
  customer: { name: string; phone: string; email?: string };
  shippingAddress: { line1: string; unit?: string; building?: string; city: string; postalCode: string };
  deliveryDate?: string;
  deliverySlot?: string;
  giftMessage?: string;
  items: { product: string; name: string; image?: string; price: number; quantity: number }[];
  subtotal: number;
  deliveryFee: number;
  deliveryDistanceKm?: number | null;
  deliveryRule?: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
};

export type Enquiry = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};
