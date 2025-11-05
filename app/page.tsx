"use client";

import Hero from "@/components/Hero";
import AnnouncementCard from "@/components/AnnouncementCard";
import QuickLinksGrid from "@/components/QuickLinksGrid";
import { announcements } from "@/data/announcements";
import { useLanguage } from "@/components/LanguageProvider";

export default function Page() {
  const { t } = useLanguage();
  return (
    <>
      <Hero />
      <section className="container-grid mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-medium mb-4">{t("home.announcements")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {announcements.map((a) => (
                <AnnouncementCard key={a.title} {...a} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <h2 className="text-xl font-medium mb-4">{t("home.quickLinks")}</h2>
            <QuickLinksGrid />
          </div>
        </div>
      </section>
    </>
  );
}
