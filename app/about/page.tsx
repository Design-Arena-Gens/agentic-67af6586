"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <section className="container-grid py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("nav.about")}</h1>
      <div className="mt-3 space-y-4 text-swiss-gray-700 max-w-2xl">
        <p>
          Switzerland is a federal state composed of 26 cantons. Its institutions balance direct democracy, federalism, and the rule of law.
        </p>
        <p>
          This hub provides official information to citizens, residents, businesses, and visitors, with emphasis on clarity and precision.
        </p>
      </div>
    </section>
  );
}
