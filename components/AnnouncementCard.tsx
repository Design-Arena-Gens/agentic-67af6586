import Link from "next/link";

export default function AnnouncementCard({ title, date, href }: { title: string; date: string; href: string }) {
  return (
    <Link href={href} className="group block rounded-xl border border-swiss-gray-200 bg-white p-5 shadow-subtle hover:border-swiss-black transition-colors">
      <p className="text-sm text-swiss-gray-600">{new Date(date).toLocaleDateString()}</p>
      <h3 className="mt-2 font-medium leading-snug group-hover:underline decoration-swiss-red/50">
        {title}
      </h3>
    </Link>
  );
}
