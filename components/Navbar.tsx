"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import SearchOverlay from "@/components/SearchOverlay";

const navItems = [
  { href: "/", key: "nav.home" },
  { href: "/government", key: "nav.government" },
  { href: "/services", key: "nav.services" },
  { href: "/laws-data", key: "nav.laws" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
];

export default function Navbar() {
  const { t, languages, lang, setLang } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/70 header-blur border-b border-swiss-gray-200">
      <div className="container-grid flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label={t("site.name") + " home"} className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 24 24" className="shrink-0">
              <rect width="24" height="24" rx="6" fill="#E30513" />
              <path d="M11 5h2v14h-2zM5 11h14v2H5z" fill="white"/>
            </svg>
            <span className="font-semibold tracking-tight">{t("site.name")}</span>
          </Link>
          <nav className="hidden md:flex items-center gap-5 ml-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-swiss-gray-700 hover:text-swiss-black transition-colors">
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSearchOpen(true)}
            className="rounded-lg border border-swiss-gray-300 px-3 py-1.5 text-sm hover:border-swiss-black hover:text-swiss-black transition-colors"
            aria-label={t("nav.search")}
          >
            {t("nav.search")}
          </button>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as any)}
            className="text-sm border border-swiss-gray-300 rounded-lg px-2 py-1 bg-white hover:border-swiss-black transition-colors"
            aria-label="Language selector"
          >
            {languages.map((l) => (
              <option value={l.code} key={l.code}>{l.label}</option>
            ))}
          </select>
        </div>
      </div>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
