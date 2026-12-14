import type { Metadata } from "next";
import PublicationIndex from "@/components/PublicationIndex";
import SiteList from "@/components/SiteList";
import { SITES } from "@/lib/sites";
import { PROJECT_BRIEFS } from "@/lib/project-briefs";
import { WORK } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Project briefs and engineering case studies in freight, finance and fleet operations, plus selected client sites.",
};

const entries = [
  ...PROJECT_BRIEFS.map((p) => ({
    href: `/work/${p.slug}`, title: p.title, summary: p.summary, category: "Project brief", meta: p.status,
  })),
  ...WORK.map((p) => ({
    href: `/work/${p.slug}`, title: p.title, summary: p.desc ?? p.subtitle, category: "Case study", meta: p.date,
  })),
];

export default function WorkPage() {
  return (
    <div className="page"><div className="container">
      <header className="index-intro">
        <h1 className="home-title">Work<span>.</span></h1>
        <p>What can dispatch learn from a truck, a timestamp, and a stubborn spreadsheet? Project briefs and case studies from freight, finance, and the systems in between.</p>
      </header>
      <PublicationIndex entries={entries} label="projects" categories={["Project brief", "Case study"]} />
      <section id="sites" className="edition-section">
        <div className="section-heading"><h2>Sites on the side</h2></div>
        <SiteList sites={SITES} label="Client sites" />
      </section>
    </div></div>
  );
}
