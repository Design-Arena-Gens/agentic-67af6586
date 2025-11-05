"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-swiss-gray-50">
      <div className="container-grid py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="[animation-delay:100ms] animate-fadeUp">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
            {t("hero.title")}<span className="text-swiss-red">.</span>
          </h1>
          <p className="mt-4 text-lg text-swiss-gray-700 max-w-xl">
            {t("hero.subtitle")}
          </p>
          <div className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-swiss-red text-white px-5 py-3 shadow-subtle hover:opacity-95 transition-opacity"
            >
              {t("hero.cta")}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-swiss-red/10 blur-3xl" />
          <div className="relative rounded-2xl border border-swiss-gray-200 bg-white p-8 shadow-subtle [animation-delay:200ms] animate-fadeUp">
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-swiss-gray-100 relative overflow-hidden">
                  <div className="absolute inset-0 grid place-items-center">
                    {i === 4 ? (
                      <svg width="40" height="40" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#E30513"/><path d="M11 5h2v14h-2zM5 11h14v2H5z" fill="white"/></svg>
                    ) : (
                      <div className="w-3/5 h-1 bg-swiss-gray-300 rounded-full" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-swiss-gray-600">Design inspired by Swiss grid systems</p>
          </div>
        </div>
      </div>
    </section>
  );
}
