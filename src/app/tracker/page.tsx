// src/app/tracker/page.tsx
// Private tracking page. Contains internal TBM figures: keep it out of search
// indexes and do not link it from the public nav.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Project tracker",
  robots: { index: false, follow: false },
};

type Metric = { label: string; value: string };

type Project = {
  n: number;
  title: string;
  group: string;
  milestone: string;
  objective: string;
  status: string;
  metrics?: Metric[];
  note?: string;
};

const PROJECTS: Project[] = [
  {
    n: 1,
    title: "ETA Automation | Southbound Planning",
    group: "Logistics, planning and software",
    milestone: "Successful test, production package prepared",
    objective:
      "Remove manual McLeod report downloads and automate the ETA data used by the Southbound planning team (McLeod + Samsara HOS, Power Automate, Office Scripts, SharePoint).",
    status: "Final live deployment not confirmed in history",
    metrics: [
      { label: "Rows written in successful test", value: "283" },
      { label: "Blank statuses handled as warnings", value: "61" },
    ],
  },
  {
    n: 2,
    title: "Flota App | Fleet Operations Platform",
    group: "Logistics, planning and software",
    milestone: "Module development",
    objective:
      "Internal read-only operational platform. McLeod is the primary source, TMT/TMW verifies equipment, Samsara GPS is supplementary.",
    status: "In development",
  },
  {
    n: 3,
    title: "Trailer Operations Dashboard | McLeod",
    group: "Logistics, planning and software",
    milestone: "Report delivered (33-section spec, 19-sheet report)",
    objective:
      "Visibility into trailer inventory, pools, projected shortages, customer dwell and recoverable charges (per diem, storage, detention, rental).",
    status: "Delivered. Figures are historical, not current inventory",
    metrics: [
      { label: "Total trailer census", value: "2,120" },
      { label: "Active trailers", value: "1,077" },
      { label: "Core operational trailers", value: "1,006" },
      { label: "Eligible 53-foot trailers", value: "780" },
      { label: "Active power units", value: "281" },
      { label: "Trailer pools", value: "517" },
      { label: "Pools with defined targets", value: "347" },
      { label: "Operational trailer ratio", value: "3.58" },
      { label: "Long-distance trailer ratio", value: "3.51" },
      { label: "Pools with projected shortages", value: "43" },
      { label: "Pools with projected surpluses", value: "47" },
      { label: "Nuevo Laredo 7-day flow", value: "52 out vs 26 in (50% imbalance)" },
    ],
  },
  {
    n: 4,
    title: "Predictive Maintenance and Fleet Reliability",
    group: "Maintenance, safety and analytics",
    milestone: "Analysis delivered",
    objective:
      "Shift from reactive repairs to data-driven preventive work using TMT maintenance records (2001–2026).",
    status: "Identified opportunity, not realized savings. Categories overlap",
    metrics: [
      { label: "Historical corrective spending", value: "$19.2M" },
      { label: "Last-12-month corrective spending", value: "$2,459,135" },
      { label: "Last-12-month roadside spending", value: "$353,683" },
      { label: "Repeat roadside failure spending", value: "$197,021" },
      { label: "Chronic unit-component spending", value: "$308,666" },
      { label: "Chronic unit-component combinations", value: "901" },
      { label: "Roadside spend on repeat failures (180 days)", value: "55.7%" },
      { label: "Modeled annual savings at 20%", value: "$491,827" },
    ],
  },
  {
    n: 5,
    title: "Air Leak Reduction Pilot | Mexicali",
    group: "Maintenance, safety and analytics",
    milestone: "Implementation plan prepared",
    objective:
      "Second air-leak repair within 90 days triggers a full diagnostic. Pilot in Mexicali, where repairs concentrate.",
    status: "Actual implementation results unverified",
    metrics: [
      { label: "Annual air-leak repair spending", value: "$84,379" },
      { label: "Repair events", value: "2,531" },
      { label: "Affected units", value: "1,011" },
      { label: "Roadside emergency spending", value: "$26,776" },
      { label: "Estimated chronic units", value: "390–400" },
      { label: "Repair events in Mexicali", value: "86%" },
    ],
  },
  {
    n: 6,
    title: "Samsara Safety Analytics",
    group: "Maintenance, safety and analytics",
    milestone: "Analysis delivered",
    objective:
      "Find unsafe driving patterns, outliers and coaching references; audit safety data against dispatch planning records.",
    status: "Delivered",
    note: "Found no traceable planner records for five fleets under review, flagged as a data-quality issue rather than driver behavior.",
  },
  {
    n: 7,
    title: "Hours of Service | Driver Performance Analytics",
    group: "Maintenance, safety and analytics",
    milestone: "Analysis delivered",
    objective:
      "Understand HOS violations, driver availability and how dispatch decisions affect performance.",
    status: "Delivered",
    note: "Tested and rejected the hypothesis that Diamond's high violation count came from tight dispatch scheduling. Needs dated driver-to-vehicle assignment history.",
  },
  {
    n: 8,
    title: "AI Voice Assistant | Operator Support",
    group: "AI and operator support",
    milestone: "Proposal and vendor evaluation",
    objective:
      "Single phone number, menu routing, urgent cases to humans, AI intake for the rest, auto-classification and tickets. Compared RingCentral AIR and Augie against custom or hybrid.",
    status: "Proposed. Recommended starting with one Fleet Manager team",
  },
  {
    n: 9,
    title: "TBM Emergency Dispatch",
    group: "AI and operator support",
    milestone: "Internal test deployment",
    objective:
      "Receive, classify (three severity levels), escalate and track operator emergencies. RingCentral, SMS, McLeod lookup, dashboard; WhatsApp planned.",
    status: "RingCentral JWT validated. Remaining: AIR config, WhatsApp, webhooks, controlled testing, procedures",
  },
  {
    n: 10,
    title: "Driver Premium Program",
    group: "AI and operator support",
    milestone: "Program documentation",
    objective:
      "Move driver performance management from punitive to measure, recognize, develop, correct. Executive brief, Spanish program, SOP and notification guide in Box.",
    status: "Designed. Adoption and results not documented",
  },
  {
    n: 11,
    title: "PLAUD-to-Box Automation",
    group: "Process automation and integration",
    milestone: "Partial operation documented",
    objective:
      "Auto-move PLAUD recordings, transcripts and summaries into Box. Planned every 30 minutes from 6:00 AM to 10:00 PM with an 8:30 PM weekday status report.",
    status: "Partial transfers, auth issues and pending transcripts documented. Full schedule not independently verified",
  },
  {
    n: 12,
    title: "Evisort-to-Box | Document Workflow Consolidation",
    group: "Process automation and integration",
    milestone: "Solution scoping",
    objective:
      "Reproduce only the OCR and document-processing functions TBM actually needs inside Box to cut licensing and support cost.",
    status: "Direction favors building in Box. Pricing, implementation and Evisort cancellation not established",
  },
  {
    n: 13,
    title: "ExpertFuel | Driver Compliance Reporting",
    group: "Process automation and integration",
    milestone: "Reporting infrastructure",
    objective:
      "Read-only SQL Server reporting replica for Power BI, Excel, DBeaver and VS Code.",
    status: "Environment and requirements established. Your role in building the replica is not confirmed",
    note: "Reporting risk: wrongly filtered report-run queries can inflate figures by up to 6x.",
  },
  {
    n: 14,
    title: "Sapien | Profitability and Fuel Cost Recovery",
    group: "Process automation and integration",
    milestone: "Cross-functional evaluation",
    objective:
      "Assess whether an external AI analytics platform adds value beyond what TBM already has (fuel recovery, lane and customer profitability, empty miles, utilization, accessorials).",
    status: "Stakeholder evaluation only. No vendor selected, no approved pilot",
  },
  {
    n: 15,
    title: "Employment Letters and Administrative Documents",
    group: "Process automation and integration",
    milestone: "Templates and supporting data",
    objective:
      "Standardize employment, FAST, recommendation and badge documents, including Nogales requirements.",
    status: "Templates and data exist in Box. No automated generator confirmed",
  },
  {
    n: 16,
    title: "DSV vs. TBM Carriers | Competitive Gap Analysis",
    group: "Strategy and technology",
    milestone: "Analysis delivered",
    objective:
      "Six-dimension comparison. Recommendation: compete on cross-border execution backed by stronger digital capabilities.",
    status: "Delivered",
  },
  {
    n: 17,
    title: "TBM AI Engineering and Technology Roadmap",
    group: "Strategy and technology",
    milestone: "Build catalog delivered",
    objective:
      "Nine engineering areas: data engineering, number validation, cross-data proofing, comparative analytics, analytical models, forecasting, predictive analytics, agentic workflows, agentic workforce. Plus a per-project impact-graph initiative.",
    status: "Planned capabilities, not nine finished builds",
  },
  {
    n: 18,
    title: "Business and Real Estate Projects",
    group: "Business development",
    milestone: "Supporting documentation",
    objective:
      "DJClub (concept, financials, lease, blueprints), Altura Solaris, apartment development strategy, FLD and MaruDJ asset organization. Found in Box; origination or lead role not established.",
    status: "Documentation only",
    metrics: [
      { label: "Apartment scenario: 1-bedroom units", value: "19" },
      { label: "Apartment scenario: 2-bedroom units", value: "19" },
      { label: "Apartment scenario: 3-bedroom units", value: "4" },
      { label: "Apartment scenario: total units", value: "42" },
    ],
    note: "Assumptions explicitly subject to market validation.",
  },
];

const FINANCIAL: Metric[] = [
  { label: "Corrective maintenance expenditure", value: "$2,459,135 / year" },
  { label: "Predictive maintenance at 10% reduction", value: "$245,914 / year" },
  { label: "Predictive maintenance at 20% reduction", value: "$491,827 / year" },
  { label: "Predictive maintenance at 30% reduction", value: "$737,741 / year" },
  { label: "Predictive maintenance at 40% reduction", value: "$983,654 / year" },
  { label: "Repeat roadside failure exposure", value: "$197,021 / year" },
  { label: "Air leak repair expenditure", value: "$84,379 / year" },
  { label: "Air leak roadside expenditure", value: "$26,776 / year" },
];

const NOT_COUNTED = [
  "TBM HUBs",
  "AI Operational Cost Analysis",
  "Northbound and Southbound Route Analysis",
  "Movement Analysis",
  "Lanes and Billing",
  "Maintenance Shop Network",
  "Ryder",
  "Drug and Alcohol Testing",
  "VoxTruck",
  "EOS 10 Meetings",
  "DJFest",
];

function MetricTable({ rows }: { rows: Metric[] }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 10 }}>
      <tbody>
        {rows.map((m) => (
          <tr key={m.label} style={{ borderTop: "1px solid var(--hair)" }}>
            <td style={{ padding: "6px 0", opacity: 0.82 }}>{m.label}</td>
            <td style={{ padding: "6px 0", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
              {m.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function TrackerPage() {
  const groups = Array.from(new Set(PROJECTS.map((p) => p.group)));

  return (
    <div className="page">
      <div className="container-read">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <Link href="/" className="pill">
            ← Home
          </Link>
          <div className="kicker">Updated 2026-12-14</div>
        </div>

        <h1 className="page-title">
          Project tracker <span className="accent">/</span>
        </h1>
        <p className="page-subtitle" style={{ maxWidth: 720 }}>
          Personal log of 18 projects and workstreams, mostly TBM Carriers. Historical portfolio: an older
          project is not necessarily pending, and a proposed one has not necessarily reached production.
        </p>
        <p className="page-subtitle" style={{ marginBottom: 18 }}>
          Source: Perplexity project inventory (full text in docs/perplexity-project-inventory.md).
        </p>

        <div className="prose">
          {groups.map((g) => (
            <section key={g}>
              <h2>{g}</h2>
              {PROJECTS.filter((p) => p.group === g).map((p) => (
                <div key={p.n} style={{ margin: "0 0 28px" }}>
                  <h3>
                    {p.n}. {p.title}
                  </h3>
                  <div className="kicker" style={{ marginBottom: 6 }}>
                    {p.milestone}
                  </div>
                  <p>{p.objective}</p>
                  <p style={{ opacity: 0.82 }}>
                    <span className="emph">Status</span> {p.status}
                  </p>
                  {p.metrics ? <MetricTable rows={p.metrics} /> : null}
                  {p.note ? <p style={{ opacity: 0.82, marginTop: 10 }}>{p.note}</p> : null}
                </div>
              ))}
            </section>
          ))}

          <hr />
          <section>
            <h2>Financial baselines</h2>
            <MetricTable rows={FINANCIAL} />
            <p style={{ opacity: 0.82, marginTop: 10 }}>
              The reduction percentages are alternative scenarios, not cumulative. The maintenance exposure
              figures overlap, so do not add them together. ETA automation, trailer optimization, AI operator
              support and software consolidation still need production measurements.
            </p>
          </section>

          <hr />
          <section>
            <h2>Shared materials, not counted as mine</h2>
            <p>Ownership or contribution could not be established for:</p>
            <ul>
              {NOT_COUNTED.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
