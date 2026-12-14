import Image from "next/image";
import Link from "next/link";
import ProjectGlyph from "@/components/ProjectGlyph";
import WorkflowTrace from "@/components/WorkflowTrace";
import { workflows } from "@/lib/workflows";
import SiteList from "@/components/SiteList";
import { LIVE_SITES } from "@/lib/sites";
import { NOTES } from "@/lib/notes";

const selections = [
  {
    slug: "enterprise-mcp-server", label: "Enterprise systems", figure: "5 → 1",
    caption: "platforms / query surface", title: "Ask five systems one question",
    summary: "An MCP server gives operations and finance a single place to look up an answer.",
    color: "apricot",
  },
  {
    slug: "voxtruck", label: "Driver education", figure: "¿Hello?",
    caption: "English / español", title: "VoxTruck rides shotgun",
    summary: "An English-language pilot for drivers, built around the conversations they have on the road.",
    color: "blue",
  },
  {
    slug: "autonomous-finance-pipeline", label: "Finance automation", figure: "6h → 20m",
    caption: "weekly report / build time", title: "The weekly report got its morning back",
    summary: "How ten linked spreadsheets became one finance reporting pipeline.",
    color: "butter",
  },
];

export default function HomePage() {
  return (
    <div className="page front-page">
      <div className="container">
        <header className="front-intro">
          <h1 className="home-title">Freight, meet <em>software.</em></h1>
          <p>I’m Benjamin Arce, an AI engineer in Guadalajara. I build tools for the people who dispatch the trucks, check the invoices, and get called when the numbers look funny.</p>
        </header>

        <section className="cover" aria-labelledby="cover-title">
          <div className="cover-art">
            <Image src="/images/paper-highway.webp" alt="A semi-truck follows an orange highway across the folds of a paper map." width={960} height={640} sizes="(max-width: 760px) 100vw, 54vw" preload />
          </div>
          <div className="cover-story">
            <p className="eyebrow">Dispatch planning <span>/</span> Field note</p>
            <h2 id="cover-title"><Link href="/notes/refreshing-the-southbound-eta-workbook">Where did yesterday’s ETA go?</Link></h2>
            <p>The truck moved. The workbook refreshed. Yesterday’s estimate vanished. Here’s how we gave a planning sheet a memory.</p>
            <div className="cover-links">
              <Link className="cover-button" href="/notes/refreshing-the-southbound-eta-workbook">Read the note <span aria-hidden="true">↗</span></Link>
              <Link className="cover-project" href="/work/southbound-eta-automation">Project brief</Link>
            </div>
          </div>
        </section>
        <WorkflowTrace workflow={workflows["southbound-eta-automation"]} />

        <section className="edition-section">
          <div className="section-heading">
            <h2>Selected work</h2>
            <Link href="/work">All projects <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="selection-grid">
            {selections.map((item) => (
              <Link className="selection" key={item.slug} href={`/work/${item.slug}`}>
                <div className={`print-panel ${item.color}`}>
                  <ProjectGlyph slug={item.slug} />
                  <span className="print-figure">{item.figure}</span>
                  <span className="print-caption">{item.caption}</span>
                </div>
                <p className="eyebrow">{item.label}</p>
                <h3>{item.title}</h3>
                <p className="entry-copy">{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="edition-section">
          <div className="section-heading">
            <h2>From the notebook</h2>
            <Link href="/notes">All notes <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="notebook-list">
            {NOTES.slice(0, 3).map((note) => (
              <Link href={`/notes/${note.slug}`} key={note.slug}>
                <span className="eyebrow">{note.tags[0]}</span>
                <h3>{note.title}</h3><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="edition-section">
          <div className="section-heading">
            <h2>Sites on the side</h2>
            <Link href="/work#sites">All sites <span aria-hidden="true">↗</span></Link>
          </div>
          <SiteList sites={LIVE_SITES} label="Live client sites" />
        </section>
      </div>
    </div>
  );
}
