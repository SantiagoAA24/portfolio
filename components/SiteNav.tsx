"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { sectionNumber, type SectionKey } from "@/lib/sections";

const items: {
  key: SectionKey;
  href: string;
  hash: string;
  page?: string;
}[] = [
  { key: "work" as const, href: "/#work", hash: "work" },
  { key: "aiDemo" as const, href: "/#ai-demo", hash: "ai-demo" },
  {
    key: "research" as const,
    href: "/research",
    hash: "research",
    page: "/research",
  },
  { key: "stack" as const, href: "/#stack", hash: "stack" },
  { key: "notes" as const, href: "/notes", hash: "notes", page: "/notes" },
  {
    key: "contact" as const,
    href: "/contact",
    hash: "contact",
    page: "/contact",
  },
];

export function SiteNav({ sections }: { sections: SectionKey[] }) {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace(/^#/, ""));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <nav className="site-nav" aria-label={t("ariaLabel")}>
      {items.filter((item) => sections.includes(item.key)).map((item) => {
        const pageActive =
          item.page !== undefined &&
          (pathname === item.page || pathname.startsWith(`${item.page}/`));
        const hashActive = isHome && hash === item.hash;
        const active = pageActive || hashActive;

        return (
          <Link
            key={item.key}
            href={item.href}
            className={
              active ? "site-nav__link site-nav__link--active" : "site-nav__link"
            }
            aria-current={active ? "page" : undefined}
          >
            {t(item.key, { n: sectionNumber(sections, item.key) })}
          </Link>
        );
      })}
    </nav>
  );
}
