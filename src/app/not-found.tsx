import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-36 sm:py-44 bg-[#faf9f5]">
      <div className="mx-auto max-w-2xl px-5 text-center space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
          404 &middot; Page Not Found
        </p>
        <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
          Return to ElevoStack
        </h1>
        <p className="text-base text-stone-600">
          This is a single-page application. Explore ElevoStack&apos;s engineering
          capabilities, software blueprints, delivery process, and contact form on
          the main page.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#121316] px-6 py-3.5 text-sm font-semibold text-[#faf9f5] hover:bg-[#27272a]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
