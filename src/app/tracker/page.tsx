// src/app/tracker/page.tsx
// Private tracking page. Contains internal TBM figures: keep it out of search
// indexes and do not link it from the public nav.
import type { Metadata } from "next";
import Link from "next/link";
import { INTRO, REGLAS_DE_LA_CASA, ROLLO } from "./rollo";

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
  intro?: string;
  scope?: { heading: string; bullets: string[] };
  tech?: { tech: string; fn: string }[];
  metricsTitle?: string;
  metrics?: Metric[];
  result: string;
  caveats?: string[];
  context?: string[];
};

const PROJECTS: Project[] = [
  {
    n: 1,
    title: "ETA Automation | Southbound Planning",
    group: "Logistics, planning and software development",
    milestone: "Successful test, production package prepared",
    objective:
      "Eliminate manual McLeod report downloads and automate the updating of the ETA information used by the Southbound planning team.",
    intro:
      "One of the most technically comprehensive projects: data collection, system integration, reverse engineering of operational calculations, and deployment coordination with IT.",
    scope: {
      heading: "What was built",
      bullets: [
        "Data extraction: automated collection of tractors, drivers, trailers, movements, deliveries and operational statuses.",
        "System integration: combined McLeod operational information with Samsara Hours of Service data.",
        "Calculation engineering: investigated and reproduced Spare Hours and driver availability calculations.",
        "Data correction: resolved discrepancies involving time zones, dates, tractor identifiers, special statuses and active movements.",
        "Excel compatibility: preserved existing SB PLAN formulas and XLOOKUP dependencies.",
        "Historical reporting: snapshot logging to preserve information previously overwritten during refreshes.",
        "Automation: automatic refreshes, manual refresh capability, validation rules and failure notifications.",
        "Deployment: server-side processing coordinated with IT and browser-based Excel updates through SharePoint.",
      ],
    },
    tech: [
      { tech: "JavaScript / Node.js", fn: "Operational data collection" },
      { tech: "Python", fn: "Data processing and feed publishing" },
      { tech: "PowerShell", fn: "Server execution" },
      { tech: "McLeod API", fn: "Transportation data" },
      { tech: "Samsara API", fn: "Driver availability" },
      { tech: "Power Automate", fn: "Workflow orchestration" },
      { tech: "Office Scripts", fn: "Excel automation" },
      { tech: "SharePoint", fn: "Data distribution" },
    ],
    metricsTitle: "Documented test result",
    metrics: [
      { label: "Rows written into the planning workbook", value: "283" },
      { label: "Blank statuses correctly handled as warnings", value: "61" },
    ],
    result:
      "A successful test, then a production script and cutover guide. The Perplexity inventory could not confirm the final live deployment.",
    context: [
      "Your Logistica Claude project says phases 1–3 are live in production: a server-side pipeline pulls McLeod and Samsara data into a JSON feed, and a Power Automate flow with an Office Script writes it into the ETA tab of TBM SOUTHBOUND PLANNING on SharePoint, which the SB PLAN tab reads via XLOOKUP. Treat that as the more recent word on deployment.",
      "Fixes along the way: a UTC vs local timestamp bug, Office Script write timeouts (solved with chunked diff-writes plus manual calculation mode and one recalc at the end), and stale-feed rejection.",
      "Hours available today = Samsara cycleRemainingDurationMs / 3,600,000, confirmed to two decimals. The McLeod avl_drive_hours fields were ruled out (they are the daily 11/14-hour limits, not the 70-hour cycle).",
      "Phase 4 is a dispatch planning board with ranked truck-to-load matching, in early design. The SB PLAN workbook turned out to be a 470-day append-only log (about 29,000 rows), and Ricardo Garza's hand-painted cell colors are his own tracking system, not rule-based, so any automated status needs his validation.",
    ],
  },
  {
    n: 2,
    title: "Flota App | Fleet Operations Platform",
    group: "Logistics, planning and software development",
    milestone: "Module development",
    objective:
      "Develop an internal operational platform that gives TBM visibility into its transportation assets and supports decision-making without modifying production records.",
    intro:
      "The documented work focused on the trailer operations module and its connection to multiple enterprise systems.",
    scope: {
      heading: "Design decisions",
      bullets: [
        "Operational architecture: McLeod is the primary operational source.",
        "Asset validation: TMT/TMW incorporated for maintenance and equipment-master verification.",
        "Geolocation: Samsara GPS defined as supplementary information.",
        "API integration: investigated available endpoints, authorization limitations and data inconsistencies.",
        "Application controls: read-only reporting and recommendation capabilities.",
        "Data reliability: alternative calculations designed where direct system information was unavailable.",
      ],
    },
    result:
      "Business value: one centralized operational application instead of several disconnected reports and manual system lookups.",
    context: [
      "Carlos Maciel is the developer on the Flota App side. Your trailer module connects through the TBM Integration layer that wraps McLeod's REST API.",
    ],
  },
  {
    n: 3,
    title: "Trailer Operations Dashboard | McLeod",
    group: "Logistics, planning and software development",
    milestone: "Report delivered (33-section requirements spec, 19-sheet report)",
    objective:
      "Give Operations complete visibility into trailer inventory, equipment distribution, projected shortages, customer utilization and potential billing opportunities.",
    intro: "A substantial reporting initiative with a 33-section requirements specification and a delivered 19-sheet analytical report.",
    scope: {
      heading: "Coverage",
      bullets: [
        "Inventory management: active, inactive, operational and specialized trailers.",
        "Trailer pools: inventory by zone, city, location and customer.",
        "Forecasting: projected inbound and outbound movements across multiple time horizons.",
        "Network imbalance: identification of shortages and surpluses.",
        "Asset utilization: idle equipment, dormant trailers and special-use equipment.",
        "Customer dwell: customers retaining equipment for extended periods.",
        "Revenue recovery: potential per diem, storage, detention and rental charges.",
        "Data quality: missing asset information, inconsistent movements and billing-rule validation.",
        "Executive reporting: customer, zone and pool scorecards with trailer-level detail.",
      ],
    },
    metricsTitle: "Historical report results (not current inventory)",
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
      { label: "Pools with projected flow shortages", value: "43" },
      { label: "Pools with projected flow surpluses", value: "47" },
      { label: "Nuevo Laredo projected 7-day flow", value: "52 outbound vs 26 inbound (50% imbalance)" },
    ],
    result:
      "Delivered report. The Nuevo Laredo imbalance was the most useful single finding.",
    context: [
      "Built against a 95-page master spec (TBM Trailer Operational Intelligence). Rule: show NOT CALCULABLE instead of zeros or estimates when source data is missing.",
      "Spec principle (section 28): outbound and inbound order-flow events are kept strictly separate from counts of unique physical trailers. Flow imbalance = ABS(in - out) / MAX(in, out).",
      "Non-core groups are excluded from operational metrics: STORAGE, STOR-PD, ETMSTORA, SALE, OTR-SALE, SHOP, TEST, RENT, X-RENT.",
      "Active blockers: some McLeod endpoints (notably /locations) are not accessible, and trailer records lack current location, movement ID or last-movement timestamp. IT access request emails were drafted in English and Spanish.",
    ],
  },
  {
    n: 4,
    title: "Predictive Maintenance and Fleet Reliability",
    group: "Maintenance, safety and operational analytics",
    milestone: "Analysis delivered",
    objective:
      "Move maintenance from reactive repairs toward data-driven preventive interventions while reducing corrective and roadside expenses.",
    intro:
      "Analysis of historical repair information, recurring component failures and the financial consequences of maintenance patterns.",
    scope: {
      heading: "What was analyzed",
      bullets: [
        "Historical analysis: TMT maintenance records spanning 2001–2026.",
        "Failure detection: repeated repairs on the same equipment and component.",
        "Financial analysis: corrective, preventive and roadside maintenance expenses.",
        "Root-cause analysis: relationships among fleet, route, equipment and component.",
        "Prioritization: chronic units and financially significant failures.",
        "Data integration: requirements for connecting maintenance records to driver assignments and preventive maintenance execution.",
      ],
    },
    metricsTitle: "Financial findings",
    metrics: [
      { label: "Historical corrective spending", value: "$19.2 million" },
      { label: "Last-12-month corrective spending", value: "$2,459,135" },
      { label: "Last-12-month roadside spending", value: "$353,683" },
      { label: "Repeat roadside failure spending", value: "$197,021" },
      { label: "Chronic unit-component spending", value: "$308,666" },
      { label: "Modeled annual savings at 20%", value: "$491,827" },
      { label: "Chronic unit-component combinations", value: "901" },
      { label: "Roadside spend involving repeat failures within 180 days", value: "55.7%" },
    ],
    result:
      "Clearest documented financial baseline in the portfolio.",
    caveats: [
      "These are identified opportunities, not realized savings.",
      "The spending categories overlap, so do not add them together.",
    ],
  },
  {
    n: 5,
    title: "Air Leak Reduction Pilot | Mexicali",
    group: "Maintenance, safety and operational analytics",
    milestone: "Implementation plan prepared",
    objective:
      "Convert the predictive maintenance analysis into a specific, measurable cost-reduction initiative.",
    intro:
      "Air-system leaks were chosen as the first targeted intervention because of recurrence, financial impact and concentration in Mexicali.",
    scope: {
      heading: "Pilot design",
      bullets: [
        "Target identification: equipment with repeated air-system repairs.",
        "Intervention rule: a second air-leak repair within 90 days triggers a comprehensive diagnostic.",
        "Maintenance strategy: fix the underlying system problem instead of repeatedly correcting isolated symptoms.",
        "Pilot location: Mexicali, due to its concentration of repair activity.",
        "Deliverables: target-unit list, implementation plan and Spanish-language action plan.",
      ],
    },
    metricsTitle: "Findings",
    metrics: [
      { label: "Annual air-leak repair spending", value: "$84,379" },
      { label: "Repair events", value: "2,531" },
      { label: "Affected units", value: "1,011" },
      { label: "Roadside emergency spending", value: "$26,776" },
      { label: "Estimated chronic units", value: "390–400" },
      { label: "Repair events concentrated in Mexicali", value: "86%" },
    ],
    result:
      "A financially quantified pilot with a defined intervention and target population.",
    caveats: ["Actual implementation results remain unverified."],
  },
  {
    n: 6,
    title: "Samsara Safety Analytics",
    group: "Maintenance, safety and operational analytics",
    milestone: "Analysis delivered",
    objective:
      "Identify unsafe driving patterns, fleet-level risks and opportunities for more effective coaching.",
    scope: {
      heading: "Scope",
      bullets: [
        "Driver performance: evaluated safety behavior and individual performance.",
        "Fleet comparison: identified outliers and comparatively strong performers.",
        "Trend analysis: evaluated changes in safety scores.",
        "Benchmarking: identified drivers whose performance could serve as a coaching reference.",
        "Data auditing: cross-referenced safety information with dispatch planning records.",
        "Systems integration: investigated missing visibility between operational systems.",
      ],
    },
    result:
      "Significant finding: no traceable planner records for five fleets under investigation. It was treated as a data-quality concern instead of being attributed to driver behavior.",
  },
  {
    n: 7,
    title: "Hours of Service | Driver Performance Analytics",
    group: "Maintenance, safety and operational analytics",
    milestone: "Analysis delivered",
    objective:
      "Understand driver availability, regulatory compliance and how dispatch decisions influence operational performance.",
    scope: {
      heading: "Scope",
      bullets: [
        "HOS violations: recurring patterns by driver and fleet.",
        "Operational efficiency: available driving hours and utilization.",
        "Dispatch analysis: violations compared against actual planning information.",
        "Root-cause validation: tested whether aggressive scheduling explained elevated violation levels.",
        "Cross-system analysis: identified the need for dated driver-to-vehicle assignment history.",
        "Reporting: a dedicated HOS performance analysis.",
      ],
    },
    result:
      "The project tested and rejected an initial hypothesis that Diamond's high violation count was explained by tight dispatch scheduling, which separated supported conclusions from assumptions.",
  },
  {
    n: 8,
    title: "AI Voice Assistant | Automated Operator Support",
    group: "Artificial intelligence and operator support",
    milestone: "Proposal and vendor evaluation",
    objective:
      "Reduce repetitive calls to Fleet Managers while making sure urgent operational issues get immediate human attention.",
    intro:
      "A proposed centralized telephone support system using AI-assisted classification and structured information collection.",
    scope: {
      heading: "Proposed design",
      bullets: [
        "Centralized intake: one telephone number with a menu-based routing system.",
        "Urgent cases: immediate transfer to responsible personnel.",
        "Nonurgent cases: AI-guided collection of four or five relevant questions.",
        "Automatic classification: issue category and priority.",
        "Ticket generation: structured notifications to responsible departments.",
        "After-hours support: routing to Night Dispatch.",
        "Communication: WhatsApp as preferred notification channel, Outlook and Teams as alternatives.",
        "Issue types covered: mileage discrepancies, diesel assignments, pickup assignments, mechanical problems, electronic logs, accidents and cargo incidents.",
      ],
    },
    result:
      "Evaluated existing commercial solutions (RingCentral AIR and Augie) against a custom or hybrid model. The proposal recommended starting with one Fleet Manager team before broader deployment.",
    context: [
      "Your FM Assistant project: phased build (Free V1, V1, V2, V3) on RingCentral and Microsoft 365, with Ernesto on the ops side and Kevin (FM leader) giving routing feedback.",
      "V1 decision (Oct 2026): IVR plus AI Receptionist lead emails into Outlook; AIR Pro demo pending. TBM activated RingCentral AI Receptionist in Oct 2026.",
      "Nov 2026: plan changed to Teams/Outlook notifications instead of WhatsApp for now. This needs a Microsoft Graph permission from IT in Azure. IT's prototype dispatch app is being upgraded to v3.1 (Sprint 1 reliability package).",
      "Meta WhatsApp Business (Cloud API) setup for Tbm Carriers de Mexico is in progress, with business portfolio verification.",
    ],
  },
  {
    n: 9,
    title: "TBM Emergency Dispatch",
    group: "Artificial intelligence and operator support",
    milestone: "Internal test deployment",
    objective:
      "Create an internal emergency management system that automatically receives, classifies, escalates and tracks operator emergencies.",
    intro:
      "Unlike the broader voice assistant proposal, this project reached an internal test deployment.",
    scope: {
      heading: "Capabilities",
      bullets: [
        "Automatic ticketing: emergency reports converted into trackable cases.",
        "Severity classification: three escalation levels.",
        "RingCentral integration: call detection and escalation.",
        "SMS notifications: immediate alerts to responsible personnel.",
        "Real-time dashboard: centralized visibility into emergencies.",
        "McLeod integration: operator information lookup.",
        "Escalation management: routing to Fleet Managers and Safety personnel.",
        "WhatsApp integration: planned additional emergency intake channel.",
      ],
    },
    result:
      "Successful RingCentral JWT validation. Remaining readiness items: AIR configuration, WhatsApp activation, webhook availability, controlled testing and formal operating procedures.",
    context: [
      "IT built the initial sketch; you are upgrading it into the best version possible. Decision: the Mexico cargo-theft protocol is left out of the upgraded system entirely.",
    ],
  },
  {
    n: 10,
    title: "Driver Premium Program",
    group: "Artificial intelligence and operator support",
    milestone: "Program documentation",
    objective:
      "Transform driver performance management from a predominantly punitive approach into a measurable recognition, development and accountability program.",
    intro:
      "The Box project holds an executive program brief, a consolidated Spanish-language program, a standard operating procedure and a notification guide.",
    scope: {
      heading: "Four principles",
      bullets: [
        "Measure: evaluate performance using verifiable information.",
        "Recognize: make strong performance visible and reward positive behavior.",
        "Develop: use coaching, communication and training to address deficiencies.",
        "Correct: apply corrective measures supported by evidence and human review.",
      ],
    },
    result:
      "Business value: better retention, safety culture, transparency and driver engagement. The proposal brings Operations, Safety and Human Resources into the evaluation and covers driver perception, equipment assignment, compliance and disciplinary practices.",
    caveats: ["The documentation establishes the program design, not its final adoption or measured results."],
  },
  {
    n: 11,
    title: "PLAUD-to-Box Automation",
    group: "Business process automation and enterprise integration",
    milestone: "Partial operation documented",
    objective:
      "Automatically centralize meeting recordings, transcripts and AI-generated summaries without users manually downloading and organizing files.",
    scope: {
      heading: "Design",
      bullets: [
        "Automated collection: retrieve new PLAUD recordings and associated documents.",
        "Cloud integration: transfer files into Box through Windows and Box Drive.",
        "Scheduled execution: every 30 minutes between 6:00 AM and 10:00 PM.",
        "Monitoring: weekday status reports at 8:30 PM.",
        "Exception handling: authorization failures, missing transcripts and incomplete uploads.",
        "Multi-account support: coordinate recordings across different users and locations.",
      ],
    },
    result:
      "Partial file transfers were documented, along with authorization issues and pending transcripts.",
    caveats: ["The Perplexity inventory could not independently verify the complete scheduled workflow."],
    context: [
      "Your PLAUD project says the Plaud-to-Box automation is live and working (Nov 2026). Box gets audio, transcript and summary, and the worker runs on an existing TBM server.",
      "Daily Outlook reminders go to users who did not upload (Jose Villarreal cc'd), using the server's built-in Outlook email supervisor. You are administering the PLAUD devices. TBM IT handles setup, servers and remote access.",
      "Planned: a weekly CEO report comparing time on calls vs time recorded, because the CEO's main concern is that not everyone is recording.",
    ],
  },
  {
    n: 12,
    title: "Evisort-to-Box | Document Workflow Consolidation",
    group: "Business process automation and enterprise integration",
    milestone: "Solution scoping",
    objective:
      "Reduce software duplication and operating expenses by reproducing the required Evisort functionality within Box.",
    scope: {
      heading: "Scope",
      bullets: [
        "Functional analysis: identify the OCR and document-processing capabilities actually required.",
        "Solution design: evaluate a custom Box-based implementation.",
        "Platform consolidation: reduce dependency on an additional enterprise platform.",
        "Cost optimization: reduce licensing, training, maintenance and support overhead.",
        "Vendor coordination: define requirements for integration, expected results and pricing.",
      ],
    },
    result: "The documented direction favored developing the necessary capabilities inside Box.",
    caveats: ["Final pricing, implementation and Evisort cancellation were not established."],
  },
  {
    n: 13,
    title: "ExpertFuel | Driver Compliance Reporting",
    group: "Business process automation and enterprise integration",
    milestone: "Reporting infrastructure",
    objective:
      "Enable more reliable internal reporting and analysis of driver fuel compliance.",
    intro:
      "The project involved a local, read-only SQL Server reporting replica and its potential use in internal analytics tools.",
    scope: {
      heading: "Scope",
      bullets: [
        "Database reporting: read-only SQL Server access.",
        "Business intelligence: Power BI and Excel compatibility.",
        "Technical analysis: DBeaver and VS Code connectivity.",
        "Data integrity: correct report-run filtering to prevent duplicated results.",
        "Infrastructure: corporate network access and Power BI gateway requirements.",
      ],
    },
    result:
      "Key reporting risk: incorrectly filtered queries can inflate figures by up to six times.",
    caveats: [
      "The evidence establishes the reporting environment and requirements, not that you personally built the database replica.",
    ],
  },
  {
    n: 14,
    title: "Sapien | Profitability and Fuel Cost Recovery",
    group: "Business process automation and enterprise integration",
    milestone: "Cross-functional evaluation",
    objective:
      "Evaluate whether an external AI analytics platform could deliver measurable financial value beyond TBM's existing capabilities.",
    scope: {
      heading: "Use cases evaluated",
      bullets: [
        "Fuel cost recovery: discrepancies between fuel expenses and recovered revenue.",
        "Lane profitability: financial performance by transportation lane.",
        "Customer profitability: low-margin or unprofitable operations.",
        "Empty miles: inefficient equipment movements.",
        "Asset utilization: underutilized resources.",
        "Accessorial revenue: potentially unbilled charges.",
        "Operational forecasting: proactive coverage requirements.",
      ],
    },
    result:
      "You brought the proposal to Operations and pushed for a cross-functional evaluation covering operational relevance, Finance-approved calculations, technical workload, data protection and incremental value over existing AI systems.",
    caveats: ["Milestone is the stakeholder evaluation. No vendor selection or approved pilot is confirmed."],
  },
  {
    n: 15,
    title: "Employment Letters and Administrative Document Management",
    group: "Business process automation and enterprise integration",
    milestone: "Templates and supporting data",
    objective:
      "Standardize recurring administrative documents for operators and personnel while reducing repetitive preparation work.",
    scope: {
      heading: "Materials in Box",
      bullets: [
        "Employment letters: standardized employment verification.",
        "FAST documentation: interview and employment-change letters.",
        "Recommendation letters: operator reference documentation.",
        "Employee badges: issuance and delivery documentation.",
        "Terminal-specific requirements: including Nogales-related documentation.",
        "Employee information: supporting Excel records for document preparation.",
      ],
    },
    result:
      "A document standardization and administrative automation opportunity.",
    caveats: ["The files confirm the supporting materials, not a completed automated document-generation system."],
    context: [
      "Your TBM CONTPAQ project scoped eight HR document formats for automation from McLeod driver data: Carta de Trabajo, Formato de Vacaciones, Gafete, Entrega de Gafete, Cambio de Trabajo FAST, Carta de Recomendación, Carta de Trabajo Gafete Nogales and Carta Solicitud FAST. It is blocked on connector bugs and IT permissions, and job title and pay rate are missing from the Drivers endpoint.",
    ],
  },
  {
    n: 16,
    title: "DSV vs. TBM Carriers | Competitive Gap Analysis",
    group: "Corporate strategy and technology development",
    milestone: "Analysis delivered",
    objective:
      "Understand how TBM compares with a major global logistics competitor and identify where technology and operational execution can create a competitive advantage.",
    scope: {
      heading: "Scope",
      bullets: [
        "Competitive benchmarking: TBM's operating model against DSV.",
        "Cross-border strategy: US–Mexico logistics differentiation.",
        "Digital capabilities: technology gaps affecting customer experience.",
        "Operational differentiation: asset-based execution and chain-of-custody advantages.",
        "Investment planning: potential initiatives, implementation responsibilities and investment requirements.",
        "Strategic positioning: where TBM should compete instead of trying to replicate global scale.",
      ],
    },
    result:
      "A six-dimension assessment that recommended competing through superior cross-border execution supported by stronger digital capabilities.",
  },
  {
    n: 17,
    title: "TBM AI Engineering and Technology Roadmap",
    group: "Corporate strategy and technology development",
    milestone: "Build catalog delivered",
    objective:
      "Define what should be engineered internally to move beyond individual AI prototypes toward scalable enterprise capabilities.",
    intro: "The roadmap explores nine interconnected development areas.",
    scope: {
      heading: "Nine engineering areas",
      bullets: [
        "Data engineering: reliable, consolidated operational data.",
        "Number validation: verify calculations and business metrics.",
        "Cross-data proofing: detect discrepancies between enterprise systems.",
        "Comparative analytics: benchmark performance across operations.",
        "Analytical models: explain operational and financial behavior.",
        "Forecasting: estimate future volumes, costs and capacity.",
        "Predictive analytics: anticipate operational risks and failures.",
        "Agentic workflows: automate multi-step business processes.",
        "Agentic workforce: coordinate specialized AI systems across departments.",
      ],
    },
    result:
      "An engineering build catalog and strategic development playbook. A parallel initiative would create performance and impact graphs for each project so business value can be tracked over time.",
    caveats: ["These are planned capabilities, not nine independently completed implementations."],
    context: [
      "Related: tbmcarriers.ai is the umbrella for the MCP server, department dashboards (consolidating into one Quasar server) and the agentic force the CEO asked for: a CEO agent plus supervisor agents per department, quality over quantity. The Billing module is the first department dashboard (three views: Billing, FMs, CSRs, Microsoft sign-in, pilot on the local DCSRV server).",
    ],
  },
  {
    n: 18,
    title: "Business, Real Estate and Investment Support",
    group: "Additional business projects",
    milestone: "Supporting documentation",
    objective:
      "Business development, real estate and investment projects documented in Box under files or folders created by your account. That alone does not establish that you originated or led each one.",
    scope: {
      heading: "Documented scope",
      bullets: [
        "DJClub: San Diego entertainment and upscale sports lounge business concept.",
        "DJClub financial planning: draft financial projections, business plan and lease documentation.",
        "DJClub architectural planning: blueprints, demolition layouts and professional service proposals.",
        "Altura Solaris: real estate and property-related documentation.",
        "Apartment development strategy: preliminary 42-apartment scenario, unit mix, rental pricing and market positioning.",
        "FLD: photography and visual asset organization.",
        "MaruDJ: photography and promotional asset organization.",
      ],
    },
    metricsTitle: "Preliminary apartment mix",
    metrics: [
      { label: "One-bedroom units", value: "19" },
      { label: "Two-bedroom units", value: "19" },
      { label: "Three-bedroom units", value: "4" },
      { label: "Total", value: "42" },
    ],
    result:
      "The mix balances rental efficiency, occupancy stability and market demand.",
    caveats: ["Assumptions were explicitly subject to market validation."],
    context: [
      "Vía del Sol (Altura Solaris, Zona Dorada, Mexicali): target total development cost 126 MDP gives about 8.28% yield on cost, stabilized value around $139.1M and about $13.1M of value created. DSCR is 0.91 at 65% LTC, so leverage has to come down to 45–50%. Building efficiency is 54% and a redesign toward about 75% is likely needed to hit the target. In your Claude notes the 42 units are three typologies (about 60, 88 and 124 m2), a different split from the 19/19/4 scenario above.",
      "DJClub (Theatre Box, 701 Fifth Ave, Gaslamp Quarter): about 18,000 SF ground floor plus third-floor bar, 10-year lease at about $75K/month base rent, no TI allowance, delivered as-is. The ABC liquor license is the gating risk. Open gaps: construction/FF&E budget, the unidentified 40% partner, and the SETT LLC vs. AJ LLC entity mismatch.",
    ],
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
  { label: "ETA automation", value: "Labor hours and planning accuracy to quantify" },
  { label: "Trailer optimization", value: "Utilization and revenue recovery to quantify" },
  { label: "AI operator support", value: "Call handling and labor capacity to quantify" },
  { label: "Software consolidation", value: "Licensing and support savings to quantify" },
];

const NOT_COUNTED: Metric[] = [
  { label: "TBM HUBs", value: "Regional transportation network development" },
  { label: "AI Operational Cost Analysis", value: "Regional driver economics by hub" },
  { label: "Northbound and Southbound Route Analysis", value: "Lane coverage and 150-mile hub analysis" },
  { label: "Movement Analysis", value: "Transportation movements within 350 miles" },
  { label: "Lanes and Billing", value: "Historical sales and transportation revenue" },
  { label: "Maintenance Shop Network", value: "Road-service provider directories" },
  { label: "Ryder", value: "Maintenance agreements and service coverage" },
  { label: "Drug and Alcohol Testing", value: "Testing provider network" },
  { label: "VoxTruck", value: "DOT education, driver training and compliance" },
  { label: "EOS 10 Meetings", value: "Executive planning and organizational strategy" },
  { label: "DJFest", value: "Entertainment and event-related project materials" },
];

function Table({ rows, left, right }: { rows: { a: string; b: string }[]; left?: string; right?: string }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 10 }}>
      {left ? (
        <thead>
          <tr style={{ textAlign: "left", opacity: 0.6 }}>
            <th style={{ padding: "4px 0", fontWeight: 500 }}>{left}</th>
            <th style={{ padding: "4px 0", fontWeight: 500, textAlign: "right" }}>{right}</th>
          </tr>
        </thead>
      ) : null}
      <tbody>
        {rows.map((r) => (
          <tr key={r.a} style={{ borderTop: "1px solid var(--hair)" }}>
            <td style={{ padding: "6px 12px 6px 0", opacity: 0.82 }}>{r.a}</td>
            <td style={{ padding: "6px 0", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{r.b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ProjectBlock({ p }: { p: Project }) {
  return (
    <div id={`p${p.n}`} style={{ margin: "0 0 44px", scrollMarginTop: 24 }}>
      <h3>
        {p.n}. {p.title}
      </h3>
      <div className="kicker" style={{ marginBottom: 8 }}>
        Last documented milestone: {p.milestone}
      </div>

      <p>
        <span className="emph">Objective</span> {p.objective}
      </p>
      {p.intro ? <p style={{ opacity: 0.82 }}>{p.intro}</p> : null}

      {ROLLO[p.n] ? (
        <>
          <h4 style={{ marginTop: 16 }}>El rollo</h4>
          {ROLLO[p.n].rollo.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </>
      ) : null}

      {p.scope ? (
        <>
          <h4 style={{ marginTop: 16 }}>{p.scope.heading}</h4>
          <ul>
            {p.scope.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </>
      ) : null}

      {p.tech ? (
        <>
          <h4 style={{ marginTop: 16 }}>Technology</h4>
          <Table rows={p.tech.map((t) => ({ a: t.tech, b: t.fn }))} left="Technology" right="Function" />
        </>
      ) : null}

      {p.metrics ? (
        <>
          <h4 style={{ marginTop: 16 }}>{p.metricsTitle ?? "Key numbers"}</h4>
          <Table rows={p.metrics.map((m) => ({ a: m.label, b: m.value }))} />
        </>
      ) : null}

      <p style={{ marginTop: 16 }}>
        <span className="emph">Documented result</span> {p.result}
      </p>

      {p.caveats ? (
        <ul style={{ opacity: 0.82 }}>
          {p.caveats.map((c) => (
            <li key={c}>
              <span className="emph">Caveat</span> {c}
            </li>
          ))}
        </ul>
      ) : null}

      {ROLLO[p.n]?.sabes.length ? (
        <div style={{ marginTop: 14 }}>
          <div className="kicker" style={{ marginBottom: 6 }}>
            Si sabes, sabes
          </div>
          <ul>
            {ROLLO[p.n].sabes.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {p.context ? (
        <div style={{ borderLeft: "2px solid var(--hair)", paddingLeft: 14, marginTop: 14 }}>
          <div className="kicker" style={{ marginBottom: 6 }}>
            From my other project notes
          </div>
          <ul>
            {p.context.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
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
          Personal log of 18 projects and workstreams, mostly TBM Carriers. This is a historical portfolio: an
          older project is not necessarily pending, and a proposed one has not necessarily reached production.
        </p>
        <p className="page-subtitle" style={{ marginBottom: 18 }}>
          Source: Perplexity project inventory (full text in docs/perplexity-project-inventory.md). Blocks marked
          &ldquo;From my other project notes&rdquo; come from my Claude project notes and are more recent where they differ.
        </p>

        {INTRO.map((para) => (
          <p key={para} className="page-subtitle" style={{ maxWidth: 720, marginBottom: 12 }}>
            {para}
          </p>
        ))}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "14px 0 26px" }}>
          {PROJECTS.map((p) => (
            <a key={p.n} href={`#p${p.n}`} className="pill" title={p.title}>
              {p.n}
            </a>
          ))}
        </div>

        <div className="prose">
          {groups.map((g) => (
            <section key={g}>
              <h2>{g}</h2>
              {PROJECTS.filter((p) => p.group === g).map((p) => (
                <ProjectBlock key={p.n} p={p} />
              ))}
            </section>
          ))}

          <hr />
          <section>
            <h2>Financial impact identified</h2>
            <Table rows={FINANCIAL.map((m) => ({ a: m.label, b: m.value }))} />
            <p style={{ opacity: 0.82, marginTop: 10 }}>
              The reduction percentages are alternative scenarios, not cumulative savings. The maintenance
              exposure figures overlap and should not be added together.
            </p>
          </section>

          <hr />
          <section>
            <h2>Shared materials, not counted as mine</h2>
            <p>Ownership or your specific contribution could not be established for these:</p>
            <Table rows={NOT_COUNTED.map((m) => ({ a: m.label, b: m.value }))} />
          </section>

          <hr />
          <section>
            <h2>Reglas de la casa</h2>
            <p>Lo que aprendí a golpes y ya no se negocia:</p>
            <ul>
              {REGLAS_DE_LA_CASA.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <hr />
          <section>
            <h2>Professional profile</h2>
            <p>
              AI and Business Systems Engineer specializing in transportation operations, enterprise automation
              and operational intelligence. Strongest differentiator: connecting operational problems,
              technology and financial outcomes, from finding the inefficiency through investigating the data,
              designing the solution, coordinating implementation and defining how value is measured.
            </p>
            <p>Priority projects to present to management:</p>
            <ol>
              <li>ETA Automation: end-to-end engineering and enterprise integration.</li>
              <li>Predictive Maintenance: financial impact and analytical engineering.</li>
              <li>Flota App and Trailer Operations: operational software and decision support.</li>
              <li>Emergency Dispatch and AI Voice Assistant: AI-enabled process transformation.</li>
              <li>Driver Premium: organizational improvement and performance management.</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
