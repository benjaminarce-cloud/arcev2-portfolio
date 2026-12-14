import type { Metadata } from "next";
import PublicationIndex from "@/components/PublicationIndex";
import { NOTES } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: "Field notes on building and debugging systems for freight, finance and the web.",
};

const entries = NOTES.map((note) => ({
  href: `/notes/${note.slug}`, title: note.title, summary: note.desc ?? note.oneLine,
  category: note.tags[0], meta: note.date,
}));

export default function NotesPage() {
  return (
    <div className="page"><div className="container">
      <header className="index-intro">
        <h1 className="home-title">Field <em>notes.</em></h1>
        <p>A workbook forgets yesterday. A truck visits the shop twice. These are the questions that sent me back to the data, and what I found there.</p>
      </header>
      <PublicationIndex entries={entries} label="notes" />
    </div></div>
  );
}
