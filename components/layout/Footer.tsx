import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CookieSettingsButton } from "@/components/cookies";
import { SITE_EMAIL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink text-paper/75">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex min-w-0 flex-col gap-3">
          <Link href="/" className="inline-flex w-fit">
            <BrandLogo variant="inverse" size="sm" className="max-w-[10rem]" />
          </Link>
          <a href={`mailto:${SITE_EMAIL}`} className="text-sm hover:text-paper">
            {SITE_EMAIL}
          </a>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <Link href="/blog" className="inline-flex min-h-[44px] items-center hover:text-paper">
            Blog
          </Link>
          {/* Previously not linked from any page (only listed in the sitemap). */}
          <Link href="/what-is-a-nigeria-expert-witness" className="inline-flex min-h-[44px] items-center hover:text-paper">
            What is a Nigeria expert witness?
          </Link>
          <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-paper">
            Privacy
          </Link>
          <Link href="/cookie-policy" className="inline-flex min-h-[44px] items-center hover:text-paper">
            Cookies
          </Link>
          <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-paper">
            Terms
          </Link>
          <CookieSettingsButton variant="footer" />
          <Link href="/#enquire" className="inline-flex min-h-[44px] items-center text-hibiscus-soft hover:text-paper">
            Request a report
          </Link>
        </nav>
      </div>
    </footer>
  );
}
