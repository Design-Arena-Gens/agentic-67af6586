import Link from "next/link";
import { quickLinks } from "@/data/quickLinks";

export default function QuickLinksGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {quickLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group rounded-xl border border-swiss-gray-200 bg-white p-5 shadow-subtle hover:-translate-y-0.5 hover:border-swiss-black transition-all"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{link.title}</h3>
            <span className="rounded-full bg-swiss-gray-100 text-swiss-gray-700 text-xs px-2 py-1">{link.category}</span>
          </div>
          <p className="mt-2 text-swiss-gray-600 text-sm">{link.description}</p>
        </Link>
      ))}
    </div>
  );
}
