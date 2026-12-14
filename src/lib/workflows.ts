type Stop = { name: string; detail: string };
export type Workflow = { title: string; stops: Stop[] };

export const workflows: Record<string, Workflow> = {
  "southbound-eta-automation": {
    title: "Follow a workbook refresh",
    stops: [
      { name: "Collect", detail: "McLeod supplies movements. Samsara supplies available driver hours." },
      { name: "Match", detail: "Tractor identifiers and time zones have to agree before the two records can share a row." },
      { name: "Snapshot", detail: "Save the previous planning state so the next shift can trace a changed estimate." },
      { name: "Refresh", detail: "Office Scripts updates the planning sheet in SharePoint and preserves its lookup formulas." },
    ],
  },
  "flota-app": {
    title: "Read a trailer across three systems",
    stops: [
      { name: "Dispatch", detail: "McLeod identifies the movement assigned to the trailer." },
      { name: "Equipment", detail: "TMT checks the equipment identity against the maintenance record." },
      { name: "Location", detail: "Samsara adds a location observation. The Flota module presents a read-only view." },
    ],
  },
  "trailer-operations-dashboard": {
    title: "Trace a trailer pool",
    stops: [
      { name: "Inventory", detail: "Start with the equipment at the customer or location." },
      { name: "Flow", detail: "Compare expected inbound trailers with departures over the planning window." },
      { name: "Target", detail: "Compare projected inventory with the pool target to find potential shortages." },
      { name: "Review", detail: "Open the individual trailer records behind the pool scorecard." },
    ],
  },
  "predictive-maintenance": {
    title: "Follow a repeat repair",
    stops: [
      { name: "Unit", detail: "Collect the TMT work orders against one piece of equipment." },
      { name: "Component", detail: "Group repairs on the same component to expose recurring faults." },
      { name: "Roadside", detail: "Check which sequences included a roadside call and prioritize units for investigation." },
    ],
  },
  "mexicali-air-leak-pilot": {
    title: "Inside the proposed shop rule",
    stops: [
      { name: "First repair", detail: "Log the air-system repair against the unit." },
      { name: "Repeat", detail: "A second repair on that unit within 90 days meets the pilot trigger." },
      { name: "Diagnostic", detail: "The proposed intervention calls for a diagnostic of the wider system." },
    ],
  },
  "voxtruck": {
    title: "Inside a practice round",
    stops: [
      { name: "Scenario", detail: "A driver practices a situation from the job, such as a dispatch call." },
      { name: "Speak", detail: "The driver answers aloud in English." },
      { name: "Feedback", detail: "The platform scores pronunciation and fluency." },
      { name: "Adapt", detail: "Lesson difficulty follows what the driver needs to practice next." },
    ],
  },
  "enterprise-mcp-server": {
    title: "Trace a cross-system lookup",
    stops: [
      { name: "Question", detail: "An operations or finance user asks a question that spans enterprise systems." },
      { name: "Tool", detail: "The assistant selects a typed MCP tool for the lookup." },
      { name: "Access", detail: "Tool-scoped authorization governs which records it can read." },
      { name: "Answer", detail: "The lookup brings the relevant records back to the assistant in one conversation." },
    ],
  },
};
