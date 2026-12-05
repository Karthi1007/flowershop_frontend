import Image from "next/image";

/** Renders product photos (uploads) optimised, and the bundled SVG artwork as-is. */
export default function ProductImage({
  src, alt, sizes = "(max-width: 768px) 50vw, 25vw", priority = false, className = "",
}: { src?: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const url = src || "/images/products/g-marigold.svg";
  return (
    <Image
      src={url}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={url.endsWith(".svg")}
      className={`object-cover ${className}`}
    />
  );
}
