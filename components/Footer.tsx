"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-20 border-t border-swiss-gray-200 bg-white">
      <div className="container-grid py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <svg width="24" height="24" viewBox="0 0 24 24" className="shrink-0">
              <rect width="24" height="24" rx="6" fill="#E30513" />
              <path d="M11 5h2v14h-2zM5 11h14v2H5z" fill="white"/>
            </svg>
            <span className="font-semibold tracking-tight">{t("site.name")}</span>
          </div>
          <p className="text-swiss-gray-600">{t("hero.subtitle")}</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="font-medium">Resources</p>
            <ul className="space-y-1 text-swiss-gray-700">
              <li><Link href="/services">{t("nav.services")}</Link></li>
              <li><Link href="/laws-data">{t("nav.laws")}</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Institution</p>
            <ul className="space-y-1 text-swiss-gray-700">
              <li><Link href="/government">{t("nav.government")}</Link></li>
              <li><Link href="/about">{t("nav.about")}</Link></li>
              <li><Link href="/contact">{t("nav.contact")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex items-end sm:justify-end">
          <p className="text-swiss-gray-500">{t("footer.copyright")} {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
