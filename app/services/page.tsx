"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function ServicesPage() {
  const { t } = useLanguage();
  return (
    <section className="container-grid py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("nav.services")}</h1>
      <p className="mt-3 text-swiss-gray-700 max-w-2xl">Public services for residents, citizens, and businesses.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: "Identity & documents", desc: "ID card, passport, civil registry." },
          { title: "Residence & moving", desc: "Address registration, permits." },
          { title: "Health & insurance", desc: "Health insurance and benefits." },
          { title: "Taxes & finance", desc: "Tax portals, customs, fees." },
          { title: "Education", desc: "Schools, universities, recognition." },
          { title: "Business", desc: "Company formation, registry, permits." },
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
