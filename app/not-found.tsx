import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-black px-5 pb-24 pt-40 text-white">
      <div className="mx-auto max-w-site">
        <p className="kicker text-white/70">404</p>
        <h1 className="section-title mt-4">Page not found</h1>
        <p className="mt-4 text-[18px] text-white/70">The page you’re looking for doesn’t exist.</p>
        <Link href="/" className="pill mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
