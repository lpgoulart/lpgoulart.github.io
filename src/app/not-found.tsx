import Link from "next/link";

export default function NotFound() {
  return (
    <main className="theme-dark grid min-h-screen place-items-center bg-ink px-6 text-center">
      <div>
        <p className="eyebrow text-coral">404 · Off the path</p>
        <h1 className="mt-4 font-display text-6xl md:text-8xl">This chapter isn&apos;t written yet.</h1>
        <Link href="/" className="mt-10 inline-flex rounded-full bg-coral px-6 py-3 text-sm font-medium text-ink hover:bg-pearl">
          Return to the journey
        </Link>
      </div>
    </main>
  );
}
