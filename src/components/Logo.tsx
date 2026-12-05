import Image from "next/image";
import Link from "next/link";

export default function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Sri Manikandan Petals World – Home" className={`inline-flex shrink-0 ${className}`}>
      <Image src={dark ? "/logo-dark.svg" : "/logo.svg"} alt="Sri Manikandan Petals World logo" width={230} height={60} priority unoptimized />
    </Link>
  );
}
