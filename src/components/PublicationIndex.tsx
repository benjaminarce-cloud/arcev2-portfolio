"use client";

import Link from "next/link";
import { useState } from "react";

export type IndexEntry = {
  href: string;
  title: string;
  summary: string;
  category: string;
  meta: string;
};

export default function PublicationIndex({ entries, label, categories }: {
  entries: IndexEntry[];
  label: "projects" | "notes";
  categories?: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const term = query.trim().toLowerCase();
  const filtered = entries.filter((entry) =>
    (!category || entry.category === category) &&
    [entry.title, entry.summary, entry.category, entry.meta].some((text) => text.toLowerCase().includes(term))
  );

  return (
    <section className="archive" aria-label={label}>
      <div className="archive-tools">
        <span className="eyebrow" role="status">{filtered.length} {filtered.length === 1 ? label.slice(0, -1) : label}</span>
        <div className="archive-inputs">
          {categories && (
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Project format">
              <option value="">All formats</option>
              {categories.map((name) => <option key={name}>{name}</option>)}
            </select>
          )}
          <input type="search" aria-label={`Search ${label}`} placeholder={`Search ${label}…`} value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
      </div>
      {filtered.map((entry) => (
        <Link className="archive-row" href={entry.href} key={entry.href}>
          <div className="archive-meta"><span className="eyebrow">{entry.category}</span><small>{entry.meta}</small></div>
          <div><h2>{entry.title}</h2><p className="entry-copy">{entry.summary}</p></div>
          <span className="archive-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
      {filtered.length === 0 && <p className="empty-result">No matching {label}. <button type="button" onClick={() => { setQuery(""); setCategory(""); }}>Show all {label}</button></p>}
    </section>
  );
}
