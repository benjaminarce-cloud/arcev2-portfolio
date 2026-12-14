// Public summaries of the work documented in docs/perplexity-project-inventory.md.
type ProjectBrief = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  detail: string;
  sections: { heading: string; body: string }[];
};

export const PROJECT_BRIEFS: ProjectBrief[] = [
  {
    slug: "southbound-eta-automation",
    title: "ETA Automation for Southbound Planning",
    status: "Tested",
    summary: "Bring McLeod movements and Samsara driver hours into the Excel workbook dispatchers already use.",
    detail: "The refresh preserves the planning formulas and saves a snapshot before the next update overwrites the data. A workbook test passed with blank statuses flagged for review. The handoff included a production script and cutover guide.",
    sections: [
      {
        heading: "When can this tractor move again?",
        body: "A delivery time in McLeod tells planning where a movement stands. The next assignment also depends on the hours the driver has available in Samsara. Reproducing the workbook’s Spare Hours calculation meant reconciling tractor identifiers, active movements, dates and time zones before publishing a row.",
      },
      {
        heading: "Changing the feed without breaking the sheet",
        body: "Node.js collected operational records and Python prepared the feed. Power Automate and Office Scripts updated the workbook through SharePoint. Existing XLOOKUP formulas still needed to resolve after a refresh, and planners needed a manual refresh option alongside the scheduled one. A successful workbook run and a prepared cutover package are the last documented milestones.",
      },
    ],
  },
  {
    slug: "flota-app",
    title: "Flota App",
    status: "In development",
    summary: "Give operations a read-only view of the fleet across dispatch, equipment and GPS systems.",
    detail: "The trailer module uses McLeod for movements, checks equipment records against TMT and uses Samsara for location. Keeping those roles explicit helps planners interpret a trailer whose GPS location differs from its dispatch record.",
    sections: [
      {
        heading: "Three records for one trailer",
        body: "Dispatch, maintenance and telematics each answer a different question. McLeod describes the assigned movement, TMT/TMW identifies the equipment, and Samsara can supply a location observation. A position on a map alone cannot establish which customer has the trailer or whether it is available for another load.",
      },
      {
        heading: "What the application can change",
        body: "The trailer module was scoped for lookups and recommendations. Production records stay under the control of the source systems. Development included checking which API endpoints the team could access and defining alternative calculations for fields the sources could not provide directly.",
      },
    ],
  },
  {
    slug: "trailer-operations-dashboard",
    title: "McLeod Trailer Operations Dashboard",
    status: "Report delivered",
    summary: "Show where trailers are today and which pools could run short as loads move.",
    detail: "The report compares inventory with pool targets and projected inbound and outbound moves. It also tracks customer dwell so operations can review trailers that sit long enough to warrant a billing check.",
    sections: [
      {
        heading: "A pool can look fine this morning",
        body: "A count of trailers at a customer tells dispatch what is there now. The report also compares expected inbound and outbound moves over several time horizons. A pool meeting its target today can still need a repositioning move if enough loaded trailers leave before replacements arrive.",
      },
      {
        heading: "Following a scorecard back to the equipment",
        body: "Operations can go from a zone or customer scorecard to the individual trailers behind it. For equipment held at a customer, dwell time surfaces a billing question. Movement history and the applicable detention, storage or rental rule still have to support a charge.",
      },
    ],
  },
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance and Fleet Reliability",
    status: "Analysis delivered",
    summary: "Find equipment that returns to the shop for the same component after a repair.",
    detail: "Grouping TMT repair records by unit and component exposed repeat roadside failures. The analysis used corrective spending to model the opportunity for preventive work. Measuring savings would require tracking repairs after an intervention.",
    sections: [
      {
        heading: "What counts as a repeat?",
        body: "A fleet-wide repair total combines unrelated failures. The analysis used TMT work orders to bring successive repairs on the same unit and component together, then examined which sequences involved a roadside call. This gave maintenance a way to prioritize equipment for investigation.",
      },
      {
        heading: "Turning the finding into a shop decision",
        body: "The air-system work in Mexicali grew out of that review. It narrowed a broad maintenance opportunity to a population of units, a repeat-repair trigger and an action the shop could take. A later evaluation would need to follow those units through subsequent repairs and preventive work.",
      },
    ],
  },
  {
    slug: "mexicali-air-leak-pilot",
    title: "Mexicali Air Leak Reduction Pilot",
    status: "Pilot designed",
    summary: "Use a repeat air-leak repair as the trigger for a full diagnostic.",
    detail: "The maintenance analysis pointed to Mexicali as a place to test the intervention. The pilot plan identifies eligible units and gives the shop a Spanish-language action plan. The documented milestone is the plan.",
    sections: [
      {
        heading: "Why start with air leaks?",
        body: "The repair history showed recurring air-system work concentrated in Mexicali. That made it possible to define a pilot around one shop and one family of failures. The target list linked the intervention to equipment that had already shown the pattern.",
      },
      {
        heading: "What the mechanic would do differently",
        body: "Under the proposed rule, a second air-leak repair on the same unit within 90 days would trigger a diagnostic of the wider system. The deliverables included the target-unit list and a Spanish-language action plan. A follow-up would need to establish which units received the diagnostic and whether they returned for another leak.",
      },
    ],
  },
  {
    slug: "samsara-safety-analytics",
    title: "Samsara Safety Analytics",
    status: "Analysis delivered",
    summary: "Read driver safety trends alongside the dispatch records that can help explain them.",
    detail: "The analysis compared fleet outliers with drivers whose records could inform coaching. Gaps in planner records limited what the team could attribute to individual drivers.",
    sections: [
      {
        heading: "Finding a coaching reference",
        body: "The review compared changes in Samsara safety scores across drivers and fleets. Strong performers provided examples for coaching, while an outlying score raised a question about the operating conditions behind it.",
      },
      {
        heading: "Following a score into dispatch",
        body: "Testing a planning explanation required tracing the relevant operation into the dispatch record. Some fleets lacked that traceability. For those cases the analysis surfaced a gap in the records and left the explanation for the safety result open.",
      },
    ],
  },
  {
    slug: "hours-of-service-analysis",
    title: "Hours of Service and Driver Performance",
    status: "Analysis delivered",
    summary: "Test whether dispatch timing explains a fleet’s pattern of hours-of-service violations.",
    detail: "The available planning records did not support the tight-scheduling hypothesis. The analysis identified dated driver-to-vehicle assignments as the missing input for matching a violation to the right driver and trip.",
    sections: [
      {
        heading: "Putting a dispatch theory to the test",
        body: "The investigation started with an apparent concentration of violations. It compared the pattern with driver availability and actual planning information to test whether tight scheduling explained it. The comparison did not support that explanation for the fleet under review.",
      },
      {
        heading: "The join depends on the day",
        body: "A truck can change drivers. Looking up its current assignment while investigating an earlier trip can attach the event to the wrong person. The analysis identified assignment history with effective dates as a prerequisite for attributing past events and deciding which cases merit follow-up.",
      },
    ],
  },
  {
    slug: "operator-voice-assistant",
    title: "AI Voice Assistant for Operator Support",
    status: "Proposal",
    summary: "Give drivers one number for routine requests and a direct transfer for urgent calls.",
    detail: "The proposal compared commercial call assistants with a custom intake flow. It scoped a pilot with one fleet manager team to test whether a short set of intake questions gives staff enough information to resolve each ticket.",
    sections: [
      {
        heading: "What happens when a driver calls?",
        body: "The proposed menu separates an urgent incident from a request such as a mileage discrepancy or pickup assignment. An urgent call goes straight to a person. Routine intake asks a short sequence of questions, classifies the request and prepares a ticket for the department that owns it. After-hours routing includes Night Dispatch.",
      },
      {
        heading: "What a pilot would settle",
        body: "The evaluation considered RingCentral AIR, Augie and custom or hybrid implementations. Starting with one fleet manager team would give reviewers a concrete test: can the receiving person act on the information in the ticket, and do calls that need a person reach one promptly?",
      },
    ],
  },
  {
    slug: "tbm-emergency-dispatch",
    title: "TBM Emergency Dispatch",
    status: "Internal test",
    summary: "Turn an operator’s emergency report into a case that dispatch can classify, route and track.",
    detail: "The test deployment brought together operator lookup, phone intake and a dispatch dashboard. RingCentral authentication was validated. Controlled call tests and operating procedures were still part of the readiness work.",
    sections: [
      {
        heading: "From incoming call to owned case",
        body: "The design turns an incoming emergency report into a ticket, looks up operator information in McLeod and assigns one of three escalation levels. The dashboard gives dispatch a shared case to follow, while SMS can alert the fleet manager or safety personnel responsible for the response.",
      },
      {
        heading: "What the internal test established",
        body: "The RingCentral authentication check demonstrated that the application could connect. A full readiness test still needed to exercise call detection, webhook delivery and escalation together. Operating procedures and the proposed WhatsApp channel were also outstanding at the documented handoff.",
      },
    ],
  },
  {
    slug: "driver-premium-program",
    title: "Driver Premium Program",
    status: "Program designed",
    summary: "Give drivers and supervisors a common process for recognition, coaching and corrective review.",
    detail: "The executive brief, Spanish program guide and notification procedure describe how Operations, Safety and HR review the evidence behind a decision. They document the proposed program and how to administer it.",
    sections: [
      {
        heading: "How a review would work",
        body: "Operations, Safety and HR each see a different part of driver performance. The program puts verifiable measures first, then gives supervisors a process for recognizing strong performance, offering coaching and reviewing corrective action. Equipment assignment and the driver’s perspective are part of that review.",
      },
      {
        heading: "What a supervisor receives",
        body: "The executive brief sets out the program, the Spanish-language guide explains it to participants, and the operating procedure and notification guide cover how to administer a decision. Adoption, driver retention and changes in safety outcomes would need evidence from a rollout.",
      },
    ],
  },
  {
    slug: "plaud-to-box",
    title: "PLAUD-to-Box Automation",
    status: "Partially tested",
    summary: "Collect meeting recordings, transcripts and summaries in Box as each file becomes available.",
    detail: "The workflow transferred files during testing. Authorization failures and transcripts still being prepared made a completed recording an unreliable signal that the whole meeting package had arrived.",
    sections: [
      {
        heading: "When is a meeting ready to file?",
        body: "A recording can be available while its transcript and generated summary are still processing. The collection job therefore has several files to account for per meeting. Seeing the audio in Box answers only one part of the completion question.",
      },
      {
        heading: "Where the transfer stopped",
        body: "The workflow used Windows and Box Drive to centralize files across accounts. Test runs surfaced both pending transcripts and authorization problems. Those conditions call for different follow-up: one may clear after processing finishes, while the other requires access to be restored. The planned schedule included a weekday status report.",
      },
    ],
  },
  {
    slug: "evisort-to-box",
    title: "Evisort-to-Box Document Workflows",
    status: "Scoping",
    summary: "Identify which contract-processing tasks a team could move into its existing Box workspace.",
    detail: "The scope starts with the OCR and document-processing functions people actually use. Those requirements give the team a basis for estimating implementation and support costs before changing platforms.",
    sections: [
      {
        heading: "Starting with the documents",
        body: "The scoping work identified the OCR and document-processing functions the team relied on in Evisort. Those functions became requirements for a possible implementation inside Box, where staff already work with files.",
      },
      {
        heading: "What would justify consolidating?",
        body: "The comparison needs the cost of building, training and supporting the Box workflow alongside the licensing cost it could replace. Defining expected results and obtaining pricing were part of vendor coordination. The documented outcome was a preferred direction, with implementation and contract decisions still open.",
      },
    ],
  },
  {
    slug: "expertfuel-compliance",
    title: "ExpertFuel Driver Compliance Reporting",
    status: "Requirements",
    summary: "Define reliable fuel-compliance reporting from a read-only SQL Server replica.",
    detail: "Power BI and Excel can query the same reporting source. Selecting the intended report run matters because repeated runs can otherwise count the same activity more than once.",
    sections: [
      {
        heading: "Why a valid query can return the wrong total",
        body: "ExpertFuel data can contain more than one report run for the same activity. Summing the rows without first selecting the intended run can inflate the apparent amount of activity even when every record came from the reporting database. The run filter is part of the business definition of the metric.",
      },
      {
        heading: "Getting the numbers to the reader",
        body: "The environment pairs a read-only SQL Server replica with Excel and Power BI. Analysts can inspect the source through DBeaver or VS Code. Corporate network access and the Power BI gateway are practical requirements for delivering refreshed reports. The documented scope covers reporting requirements and the environment.",
      },
    ],
  },
  {
    slug: "sapien-profitability",
    title: "Sapien Profitability and Fuel Cost Recovery",
    status: "Evaluation",
    summary: "Assess where an analytics platform could improve fuel recovery and lane profitability reporting.",
    detail: "The evaluation brought operational use cases to Operations and called for Finance to validate the calculations. Vendor selection and pilot approval were still open at this stage.",
    sections: [
      {
        heading: "What would the platform find?",
        body: "The use cases included fuel costs that revenue did not recover, lanes with weak margins, empty equipment moves and potential unbilled accessorials. Each asks a different business question. Recovering a charge, for example, requires knowing whether the service was billable in the first place.",
      },
      {
        heading: "Who decides whether the answer is useful?",
        body: "Operations was asked to assess the relevance of the use cases, with Finance validating the calculations. The evaluation also weighed implementation effort, data protection and the capabilities already available internally. The record reaches stakeholder evaluation.",
      },
    ],
  },
  {
    slug: "employment-documents",
    title: "Employment Letters and Administrative Documents",
    status: "Templates",
    summary: "Standardize the letters and supporting records staff need for employment verification and badges.",
    detail: "The materials cover employment, FAST interviews, recommendations and terminal-specific requirements. They provide templates and reference data for staff preparing each document.",
    sections: [
      {
        heading: "One employee, several kinds of letter",
        body: "Employment verification, FAST interviews, employment changes and recommendations require different wording. The materials also cover badge issuance and terminal-specific requirements such as those for Nogales. A generic letter would leave staff to reconstruct those differences each time.",
      },
      {
        heading: "What could be reused",
        body: "The collection combines templates with supporting employee records in Excel. A future document generator could draw the recurring fields from those records while retaining the correct template for each request. The documented deliverable is the material staff can already use to prepare documents.",
      },
    ],
  },
  {
    slug: "cross-border-competitive-analysis",
    title: "DSV and TBM Cross-Border Competitive Analysis",
    status: "Analysis delivered",
    summary: "Compare how two freight carriers serve customers moving goods across the US–Mexico border.",
    detail: "The assessment examined operational control, chain of custody and the digital tools customers use to follow a shipment. Its recommendation centered on making cross-border execution more visible to customers.",
    sections: [
      {
        heading: "Following a shipment across the border",
        body: "The comparison examined where an asset-based carrier controls a handoff, how it maintains chain of custody, and what a customer can see while the shipment is moving. That framing connects digital capabilities to specific customer questions during a US–Mexico move.",
      },
      {
        heading: "From comparison to investment choices",
        body: "The assessment considered technology gaps, implementation responsibilities and investment needs across six dimensions. The recommendation focused on using digital tools to make cross-border execution more visible to customers. It provides a direction for investment planning.",
      },
    ],
  },
  {
    slug: "ai-engineering-roadmap",
    title: "TBM AI Engineering and Technology Roadmap",
    status: "Roadmap delivered",
    summary: "Map the data and validation work needed to support forecasting and automated workflows.",
    detail: "The engineering catalog connects each proposed capability to its prerequisites. For example, reconciling metrics across systems gives teams a way to check the inputs to a forecast. The roadmap also proposes tracking impact as projects ship.",
    sections: [
      {
        heading: "Which number should a forecast trust?",
        body: "The catalog starts with consolidating operational data, checking business calculations and reconciling discrepancies across systems. Only then can teams compare performance, explain a cost pattern or forecast demand using inputs they understand.",
      },
      {
        heading: "How to tell whether a build helped",
        body: "The roadmap extends from analytical models into predictive tools and multi-step agent workflows. A parallel proposal calls for tracking each project’s performance and impact over time. That lets a team distinguish delivery of a technical capability from the operational change it was meant to produce.",
      },
    ],
  },
  {
    slug: "business-and-real-estate-planning",
    title: "Business Development and Real Estate Planning",
    status: "Planning materials",
    summary: "Supporting materials for entertainment concepts, property planning and investment scenarios.",
    detail: "The collection includes business plans, architectural proposals and an apartment mix scenario whose assumptions need market validation. The materials establish the scope of planning work. Project leadership is unconfirmed.",
    sections: [
      {
        heading: "What went into a venue plan",
        body: "The DJClub materials bring together a San Diego venue concept, draft financial projections, lease documents, architectural layouts and professional service proposals. Read together, they connect the operating concept to questions about the space and the work needed to prepare it.",
      },
      {
        heading: "What the property scenario tested",
        body: "The apartment planning materials considered the mix of unit sizes alongside rental pricing, occupancy and market positioning. The assumptions required market validation. Other supporting materials cover Altura Solaris and visual assets for creative projects; the collection does not establish an individual lead role.",
      },
    ],
  },
];

export function findProjectBrief(slug: string) {
  return PROJECT_BRIEFS.find((brief) => brief.slug === slug);
}
