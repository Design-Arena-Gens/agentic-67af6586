"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function LawsDataPage() {
  const { t } = useLanguage();
  return (
    <section className="container-grid py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("nav.laws")}</h1>
      <p className="mt-3 text-swiss-gray-700 max-w-2xl">Constitution, federal acts, consultations, and open data resources.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: "Federal Constitution", desc: "Principles and fundamental rights." },
          { title: "Federal acts", desc: "Legislation by domain." },
          { title: "Consultations", desc: "Ongoing and past procedures." },
          { title: "Open data portal", desc: "Datasets and APIs." },
          { title: "Statistics", desc: "Key indicators and publications." },
          { title: "Transparency", desc: "Access to information and archives." },
        ].map((it) => (
          <div key={it.title} className="rounded-xl border border-swiss-gray-200 bg-white p-5 shadow-subtle hover:border-swiss-black transition-colors">
            <h3 className="font-medium">{it.title}</h3>
            <p className="mt-2 text-sm text-swiss-gray-600">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
