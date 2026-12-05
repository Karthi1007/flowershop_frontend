import Link from "next/link";

export default function NotFound() {
  return (
    <div className="kolam grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <p className="font-display text-8xl font-bold text-maroon">404</p>
        <p className="mt-2 font-display text-3xl text-maroon">This flower has wandered off 🥀</p>
        <p className="mt-2 text-ink/60">The page you’re looking for doesn’t exist.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/shop" className="btn btn-outline text-maroon">Shop flowers</Link>
        </div>
      </div>
    </div>
  );
}
