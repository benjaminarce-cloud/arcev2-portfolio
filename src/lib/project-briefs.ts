// Public summaries of the work documented in docs/perplexity-project-inventory.md.
type ProjectBrief = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  detail: string;
};

export const PROJECT_BRIEFS: ProjectBrief[] = [
  {
    slug: "southbound-eta-automation",
    title: "ETA Automation for Southbound Planning",
    status: "Tested",
    summary: "Bring McLeod movements and Samsara driver hours into the Excel workbook dispatchers already use.",
    detail: "The refresh preserves the planning formulas and saves a snapshot before the next update overwrites the data. A workbook test passed with blank statuses flagged for review. The handoff included a production script and cutover guide.",
  },
  {
    slug: "flota-app",
    title: "Flota App",
    status: "In development",
    summary: "Give operations a read-only view of the fleet across dispatch, equipment and GPS systems.",
    detail: "The trailer module uses McLeod for movements, checks equipment records against TMT and uses Samsara for location. Keeping those roles explicit helps planners interpret a trailer whose GPS location differs from its dispatch record.",
  },
  {
    slug: "trailer-operations-dashboard",
    title: "McLeod Trailer Operations Dashboard",
    status: "Report delivered",
    summary: "Show where trailers are today and which pools could run short as loads move.",
    detail: "The report compares inventory with pool targets and projected inbound and outbound moves. It also tracks customer dwell so operations can review trailers that sit long enough to warrant a billing check.",
  },
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance and Fleet Reliability",
    status: "Analysis delivered",
    summary: "Find equipment that returns to the shop for the same component after a repair.",
    detail: "Grouping TMT repair records by unit and component exposed repeat roadside failures. The analysis used corrective spending to model the opportunity for preventive work. Measuring savings would require tracking repairs after an intervention.",
  },
  {
    slug: "mexicali-air-leak-pilot",
    title: "Mexicali Air Leak Reduction Pilot",
    status: "Pilot designed",
    summary: "Use a repeat air-leak repair as the trigger for a full diagnostic.",
    detail: "The maintenance analysis pointed to Mexicali as a place to test the intervention. The pilot plan identifies eligible units and gives the shop a Spanish-language action plan. The documented milestone is the plan.",
  },
  {
    slug: "samsara-safety-analytics",
    title: "Samsara Safety Analytics",
    status: "Analysis delivered",
    summary: "Read driver safety trends alongside the dispatch records that can help explain them.",
    detail: "The analysis compared fleet outliers with drivers whose records could inform coaching. Gaps in planner records limited what the team could attribute to individual drivers.",
  },
  {
    slug: "hours-of-service-analysis",
    title: "Hours of Service and Driver Performance",
    status: "Analysis delivered",
    summary: "Test whether dispatch timing explains a fleet’s pattern of hours-of-service violations.",
    detail: "The available planning records did not support the tight-scheduling hypothesis. The analysis identified dated driver-to-vehicle assignments as the missing input for matching a violation to the right driver and trip.",
  },
  {
    slug: "operator-voice-assistant",
    title: "AI Voice Assistant for Operator Support",
    status: "Proposal",
    summary: "Give drivers one number for routine requests and a direct transfer for urgent calls.",
    detail: "The proposal compared commercial call assistants with a custom intake flow. It scoped a pilot with one fleet manager team to test whether a short set of intake questions gives staff enough information to resolve each ticket.",
  },
  {
    slug: "tbm-emergency-dispatch",
    title: "TBM Emergency Dispatch",
    status: "Internal test",
    summary: "Turn an operator’s emergency report into a case that dispatch can classify, route and track.",
    detail: "The test deployment brought together operator lookup, phone intake and a dispatch dashboard. RingCentral authentication was validated. Controlled call tests and operating procedures were still part of the readiness work.",
  },
  {
    slug: "driver-premium-program",
    title: "Driver Premium Program",
    status: "Program designed",
    summary: "Give drivers and supervisors a common process for recognition, coaching and corrective review.",
    detail: "The executive brief, Spanish program guide and notification procedure describe how Operations, Safety and HR review the evidence behind a decision. They document the proposed program and how to administer it.",
  },
  {
    slug: "plaud-to-box",
    title: "PLAUD-to-Box Automation",
    status: "Partially tested",
    summary: "Collect meeting recordings, transcripts and summaries in Box as each file becomes available.",
    detail: "The workflow transferred files during testing. Authorization failures and transcripts still being prepared made a completed recording an unreliable signal that the whole meeting package had arrived.",
  },
  {
    slug: "evisort-to-box",
    title: "Evisort-to-Box Document Workflows",
    status: "Scoping",
    summary: "Identify which contract-processing tasks a team could move into its existing Box workspace.",
    detail: "The scope starts with the OCR and document-processing functions people actually use. Those requirements give the team a basis for estimating implementation and support costs before changing platforms.",
  },
  {
    slug: "expertfuel-compliance",
    title: "ExpertFuel Driver Compliance Reporting",
    status: "Requirements",
    summary: "Define reliable fuel-compliance reporting from a read-only SQL Server replica.",
    detail: "Power BI and Excel can query the same reporting source. Selecting the intended report run matters because repeated runs can otherwise count the same activity more than once.",
  },
  {
    slug: "sapien-profitability",
    title: "Sapien Profitability and Fuel Cost Recovery",
    status: "Evaluation",
    summary: "Assess where an analytics platform could improve fuel recovery and lane profitability reporting.",
    detail: "The evaluation brought operational use cases to Operations and called for Finance to validate the calculations. Vendor selection and pilot approval were still open at this stage.",
  },
  {
    slug: "employment-documents",
    title: "Employment Letters and Administrative Documents",
    status: "Templates",
    summary: "Standardize the letters and supporting records staff need for employment verification and badges.",
    detail: "The materials cover employment, FAST interviews, recommendations and terminal-specific requirements. They provide templates and reference data for staff preparing each document.",
  },
  {
    slug: "cross-border-competitive-analysis",
    title: "DSV and TBM Cross-Border Competitive Analysis",
    status: "Analysis delivered",
    summary: "Compare how two freight carriers serve customers moving goods across the US–Mexico border.",
    detail: "The assessment examined operational control, chain of custody and the digital tools customers use to follow a shipment. Its recommendation centered on making cross-border execution more visible to customers.",
  },
  {
    slug: "ai-engineering-roadmap",
    title: "TBM AI Engineering and Technology Roadmap",
    status: "Roadmap delivered",
    summary: "Map the data and validation work needed to support forecasting and automated workflows.",
    detail: "The engineering catalog connects each proposed capability to its prerequisites. For example, reconciling metrics across systems gives teams a way to check the inputs to a forecast. The roadmap also proposes tracking impact as projects ship.",
  },
  {
    slug: "business-and-real-estate-planning",
    title: "Business Development and Real Estate Planning",
    status: "Planning materials",
    summary: "Supporting materials for entertainment concepts, property planning and investment scenarios.",
    detail: "The collection includes business plans, architectural proposals and an apartment mix scenario whose assumptions need market validation. The materials establish the scope of planning work. Project leadership is unconfirmed.",
  },
];

export function findProjectBrief(slug: string) {
  return PROJECT_BRIEFS.find((brief) => brief.slug === slug);
}
