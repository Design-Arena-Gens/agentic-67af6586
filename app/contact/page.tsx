"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <section className="container-grid py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("nav.contact")}</h1>
      <p className="mt-3 text-swiss-gray-700 max-w-2xl">
        For assistance with federal services, contact the respective department or use the general inquiry form.
      </p>
      <form className="mt-8 max-w-xl grid grid-cols-1 gap-4">
        <input className="border border-swiss-gray-300 rounded-lg px-3 py-2" placeholder="Name" />
        <input type="email" className="border border-swiss-gray-300 rounded-lg px-3 py-2" placeholder="Email" />
        <textarea rows={5} className="border border-swiss-gray-300 rounded-lg px-3 py-2" placeholder="Message" />
        <button className="justify-self-start rounded-xl bg-swiss-black text-white px-4 py-2 hover:opacity-90 transition-opacity">Send</button>
      </form>
    </section>
  );
}
