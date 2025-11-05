"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function GovernmentPage() {
  const { t } = useLanguage();
  return (
    <section className="container-grid py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("nav.government")}</h1>
      <p className="mt-3 text-swiss-gray-700 max-w-2xl">
        Federal Council, Federal Assembly, federal administration, and independent authorities.
      </p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {["Federal Council", "Federal Assembly", "Administration", "Cantons", "Diplomacy", "Institutions"].map((title) => (
          <div key={title} className="rounded-xl border border-swiss-gray-200 bg-white p-5 shadow-subtle hover:border-swiss-black transition-colors">
            <h3 className="font-medium">{title}</h3>
            <p className="mt-2 text-sm text-swiss-gray-600">Overview, responsibilities, and key links.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
