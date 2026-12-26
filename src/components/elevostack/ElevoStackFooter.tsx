import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { ElevoStackLogo } from "@/components/elevostack/ElevoStackLogo";
import { ELEVOSTACK_BRAND, ELEVOSTACK_NAV_LINKS } from "@/data/elevostack";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function ElevoStackFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0e11] text-stone-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center text-[#faf9f5]"
              aria-label={`${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline}`}
            >
              <ElevoStackLogo tone="light" size="md" showTagline />
            </a>
            <p className="text-sm text-stone-400 leading-relaxed">
              {ELEVOSTACK_BRAND.subTagline}
            </p>
            <a
              href={`mailto:${ELEVOSTACK_BRAND.email}`}
              className="inline-block text-sm text-stone-200 hover:text-[#e5c896] transition-colors"
            >
              {ELEVOSTACK_BRAND.email}
            </a>
          </div>

          <nav
            aria-label="Footer Section Links"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm"
          >
            {ELEVOSTACK_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-stone-300 hover:text-[#faf9f5] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-[#e5c896] hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap gap-3">
            {ELEVOSTACK_BRAND.social.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-stone-300 hover:border-[#d4b079] hover:text-[#faf9f5] transition-colors"
              >
                <span>{soc.label}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-stone-500">
          <p>
            &copy; <CurrentYear /> {ELEVOSTACK_BRAND.name} &mdash; {ELEVOSTACK_BRAND.tagline}
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span>Custom Web, Mobile &amp; AI Software Engineering.</span>
            <a
              href="/llms.txt"
              className="text-stone-400 hover:text-[#e5c896] transition-colors underline underline-offset-4"
            >
              llms.txt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
