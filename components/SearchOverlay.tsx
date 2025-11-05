"use client";

import { useEffect, useMemo, useState } from "react";
import { searchIndex } from "@/data/searchIndex";
import Link from "next/link";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [] as typeof searchIndex;
    return searchIndex.filter((item) =>
      [item.title, item.description, item.category].some((f) => f.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30" onClick={onClose}>
      <div
        className="container-grid pointer-events-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-auto mt-20 rounded-2xl bg-white border border-swiss-gray-200 shadow-subtle animate-fadeUp">
          <div className="flex items-center gap-3 border-b border-swiss-gray-200 px-4 sm:px-6 py-3">
            <svg width="18" height="18" viewBox="0 0 24 24" className="text-swiss-gray-600"><path d="M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm0 0 5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <input
              autoFocus
              className="w-full outline-none text-sm placeholder-swiss-gray-500"
              placeholder="Search Switzerland..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button onClick={onClose} aria-label="Close" className="text-swiss-gray-600 hover:text-swiss-black">Esc</button>
          </div>
          <div className="max-h-[60vh] overflow-auto divide-y divide-swiss-gray-100">
            {results.length === 0 ? (
              <p className="px-4 sm:px-6 py-6 text-sm text-swiss-gray-600">Start typing to search pages, services, and data.</p>
            ) : (
              results.map((item) => (
                <Link key={item.href} href={item.href} className="block px-4 sm:px-6 py-4 hover:bg-swiss-gray-50">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{item.title}</h4>
                    <span className="text-xs rounded-full bg-swiss-gray-100 text-swiss-gray-700 px-2 py-1">{item.category}</span>
                  </div>
                  <p className="mt-1 text-sm text-swiss-gray-600 line-clamp-2">{item.description}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
