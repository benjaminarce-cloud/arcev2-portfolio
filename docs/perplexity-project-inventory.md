# Your project portfolio

I identified **18 projects and significant workstreams** across your conversation history, previous deliverables, project notes and Box files. Most are related to TBM Carriers, covering AI implementation, software development, operational engineering, automation, business intelligence and cost optimization.

I've included historical projects, not just your current workload, and distinguished between completed analyses, working automations, proposed initiatives and documented project participation.

## Executive overview

| # | Project | Primary area | Last documented milestone |
|---|---|---|---|
| 1 | ETA Automation | Logistics automation | Successful test, production package prepared |
| 2 | Flota App | Software development | Module development |
| 3 | Trailer Operations Dashboard | Business intelligence | Report delivered |
| 4 | Predictive Maintenance | Cost optimization | Analysis delivered |
| 5 | Air Leak Reduction Pilot | Maintenance engineering | Implementation plan prepared |
| 6 | Samsara Safety Analytics | Safety | Analysis delivered |
| 7 | Hours of Service Analytics | Operational efficiency | Analysis delivered |
| 8 | AI Voice Assistant | Artificial intelligence | Proposal and vendor evaluation |
| 9 | TBM Emergency Dispatch | Software and AI | Internal test deployment |
| 10 | Driver Premium | Performance management | Program documentation |
| 11 | PLAUD-to-Box Automation | Process automation | Partial operation documented |
| 12 | Evisort-to-Box Consolidation | Document intelligence | Solution scoping |
| 13 | ExpertFuel Reporting | Fuel management | Reporting infrastructure |
| 14 | Sapien Profitability Evaluation | Financial analytics | Cross-functional evaluation |
| 15 | Employment Document Management | Administrative automation | Templates and supporting data |
| 16 | DSV vs. TBM Competitive Analysis | Corporate strategy | Analysis delivered |
| 17 | AI Engineering Roadmap | Technology strategy | Build catalog delivered |
| 18 | Business and Real Estate Projects | Business development | Supporting documentation |

## Logistics, planning and software development

### 1. ETA Automation | Southbound Planning

**Objective:** Eliminate manual McLeod report downloads and automate the updating of the ETA information used by the Southbound planning team.

This is one of your most technically comprehensive projects, involving data collection, system integration, reverse engineering of operational calculations and deployment coordination with IT.

- **Data extraction:** Automated collection of tractors, drivers, trailers, movements, deliveries and operational statuses.
- **System integration:** Combined McLeod operational information with Samsara Hours of Service data.
- **Calculation engineering:** Investigated and reproduced Spare Hours and driver availability calculations.
- **Data correction:** Resolved discrepancies involving time zones, dates, tractor identifiers, special statuses and active movements.
- **Excel compatibility:** Preserved existing SB PLAN formulas and XLOOKUP dependencies.
- **Historical reporting:** Developed snapshot logging to preserve information previously overwritten during refreshes.
- **Automation:** Designed automatic refreshes, manual refresh capability, validation rules and failure notifications.
- **Deployment:** Coordinated server-side processing with IT and browser-based Excel updates through SharePoint.

| Technology | Function |
|---|---|
| JavaScript / Node.js | Operational data collection |
| Python | Data processing and feed publishing |
| PowerShell | Server execution |
| McLeod API | Transportation data |
| Samsara API | Driver availability |
| Power Automate | Workflow orchestration |
| Office Scripts | Excel automation |
| SharePoint | Data distribution |

**Documented result:** A successful test wrote 283 rows into the planning workbook, with 61 blank statuses correctly handled as warnings. A production script and cutover guide were subsequently prepared, although the final live deployment is not confirmed in the available history. ETA project · Final validation[18][156]

### 2. Flota App | Fleet Operations Platform

**Objective:** Develop an internal operational platform that gives TBM visibility into its transportation assets and supports decision-making without modifying production records.

Your documented work focused particularly on the trailer operations module and its connection to multiple enterprise systems.

- **Operational architecture:** Established McLeod as the primary operational source.
- **Asset validation:** Incorporated TMT/TMW for maintenance and equipment-master verification.
- **Geolocation:** Defined Samsara GPS as supplementary information.
- **API integration:** Investigated available endpoints, authorization limitations and data inconsistencies.
- **Application controls:** Established read-only reporting and recommendation capabilities.
- **Data reliability:** Designed alternative calculations where direct system information was unavailable.

**Business value:** Create a centralized operational application instead of relying on multiple disconnected reports and manual system lookups. Flota App project[20]

### 3. Trailer Operations Dashboard | McLeod

**Objective:** Give Operations complete visibility into trailer inventory, equipment distribution, projected shortages, customer utilization and potential billing opportunities.

This was a substantial reporting initiative with a 33-section requirements specification and a delivered 19-sheet analytical report.

- **Inventory management:** Active, inactive, operational and specialized trailers.
- **Trailer pools:** Inventory by zone, city, location and customer.
- **Forecasting:** Projected inbound and outbound movements across multiple time horizons.
- **Network imbalance:** Identification of shortages and surpluses.
- **Asset utilization:** Idle equipment, dormant trailers and special-use equipment.
- **Customer dwell:** Identification of customers retaining equipment for extended periods.
- **Revenue recovery:** Potential per diem, storage, detention and rental charges.
- **Data quality:** Missing asset information, inconsistent movements and billing-rule validation.
- **Executive reporting:** Customer, zone and pool scorecards with trailer-level detail.

The historical report produced the following results:

| Metric | Reported result |
|---|---:|
| Total trailer census | 2,120 |
| Active trailers | 1,077 |
| Core operational trailers | 1,006 |
| Eligible 53-foot trailers | 780 |
| Active power units | 281 |
| Trailer pools | 517 |
| Pools with defined targets | 347 |
| Operational trailer ratio | 3.58 |
| Long-distance trailer ratio | 3.51 |
| Pools with projected flow shortages | 43 |
| Pools with projected flow surpluses | 47 |

A particularly useful finding was Nuevo Laredo's projected seven-day imbalance: 52 outbound versus 26 inbound trailers, representing a 50% imbalance at the time of analysis. These are historical report figures, not current inventory. Trailer operations report[27]

## Maintenance, safety and operational analytics

### 4. Predictive Maintenance and Fleet Reliability

**Objective:** Move maintenance from reactive repairs toward data-driven preventive interventions while reducing corrective and roadside expenses.

You worked on analyzing historical repair information, recurring component failures and the financial consequences of maintenance patterns.

- **Historical analysis:** TMT maintenance records spanning 2001–2026.
- **Failure detection:** Repeated repairs on the same equipment and component.
- **Financial analysis:** Corrective, preventive and roadside maintenance expenses.
- **Root-cause analysis:** Investigation of fleet, route, equipment and component relationships.
- **Prioritization:** Identification of chronic units and financially significant failures.
- **Data integration:** Requirements for connecting maintenance records to driver assignments and preventive maintenance execution.

| Financial finding | Amount |
|---|---:|
| Historical corrective spending | $19.2 million |
| Last-12-month corrective spending | $2,459,135 |
| Last-12-month roadside spending | $353,683 |
| Repeat roadside failure spending | $197,021 |
| Chronic unit-component spending | $308,666 |
| Modeled annual savings at 20% | $491,827 |

The analysis identified 901 chronic unit-component combinations and found that 55.7% of roadside spending involved repeat failures within 180 days. These represent identified opportunities, not realized savings, and the spending categories overlap. Fleet reliability analysis · Expanded maintenance findings[19][37]

### 5. Air Leak Reduction Pilot | Mexicali

**Objective:** Convert the predictive maintenance analysis into a specific, measurable cost-reduction initiative.

You selected air-system leaks as the first targeted intervention because of their recurrence, financial impact and concentration in Mexicali.

- **Target identification:** Equipment with repeated air-system repairs.
- **Intervention rule:** A second air-leak repair within 90 days triggers a comprehensive diagnostic.
- **Maintenance strategy:** Address the underlying system problem rather than repeatedly correcting isolated symptoms.
- **Pilot location:** Mexicali, due to its concentration of repair activity.
- **Deliverables:** Target-unit list, implementation plan and Spanish-language action plan.

| Finding | Result |
|---|---:|
| Annual air-leak repair spending | $84,379 |
| Repair events | 2,531 |
| Affected units | 1,011 |
| Roadside emergency spending | $26,776 |
| Estimated chronic units | 390–400 |
| Repair events concentrated in Mexicali | 86% |

**Documented result:** A financially quantified pilot with a defined intervention and target population. Actual implementation results remain unverified. Air leak pilot[40]

### 6. Samsara Safety Analytics

**Objective:** Identify unsafe driving patterns, fleet-level risks and opportunities for more effective coaching.

- **Driver performance:** Evaluated safety behavior and individual performance.
- **Fleet comparison:** Identified outliers and comparatively strong performers.
- **Trend analysis:** Evaluated changes in safety scores.
- **Benchmarking:** Identified drivers whose performance could serve as a coaching reference.
- **Data auditing:** Cross-referenced safety information with dispatch planning records.
- **Systems integration:** Investigated missing visibility between operational systems.

One significant finding was the absence of traceable planner records for five fleets being investigated, raising a data-quality concern rather than immediately attributing the results to driver behavior. Safety analysis[37]

### 7. Hours of Service | Driver Performance Analytics

**Objective:** Understand driver availability, regulatory compliance and how dispatch decisions influence operational performance.

- **HOS violations:** Identified recurring patterns by driver and fleet.
- **Operational efficiency:** Investigated available driving hours and utilization.
- **Dispatch analysis:** Compared violations against actual planning information.
- **Root-cause validation:** Tested whether aggressive scheduling explained elevated violation levels.
- **Cross-system analysis:** Identified the need for dated driver-to-vehicle assignment history.
- **Reporting:** Produced a dedicated HOS performance analysis.

The project tested and rejected an initial hypothesis that Diamond's high violation count was explained by tight dispatch scheduling. This helped distinguish supported conclusions from assumptions. HOS analysis[37]

## Artificial intelligence and operator support

### 8. AI Voice Assistant | Automated Operator Support

**Objective:** Reduce repetitive calls to Fleet Managers while ensuring urgent operational issues receive immediate human attention.

You developed a proposed centralized telephone support system using AI-assisted classification and structured information collection.

- **Centralized intake:** One telephone number with a menu-based routing system.
- **Urgent cases:** Immediate transfer to responsible personnel.
- **Nonurgent cases:** AI-guided collection of four or five relevant questions.
- **Automatic classification:** Identification of issue category and priority.
- **Ticket generation:** Structured notifications to responsible departments.
- **After-hours support:** Routing to Night Dispatch.
- **Communication:** WhatsApp as the preferred notification channel, with Outlook and Teams as alternatives.

The proposed system covered mileage discrepancies, diesel assignments, pickup assignments, mechanical problems, electronic logs, accidents and cargo incidents.

You also evaluated existing commercial solutions, including RingCentral AIR and Augie, against a custom or hybrid implementation model. The documented proposal recommended starting with one Fleet Manager team before broader deployment. Voice assistant proposal · Vendor evaluation[16][26]

### 9. TBM Emergency Dispatch

**Objective:** Create an internal emergency management system that automatically receives, classifies, escalates and tracks operator emergencies.

Unlike the broader voice assistant proposal, this project reached an internal test deployment.

- **Automatic ticketing:** Emergency reports converted into trackable cases.
- **Severity classification:** Three escalation levels.
- **RingCentral integration:** Call detection and escalation.
- **SMS notifications:** Immediate alerts to responsible personnel.
- **Real-time dashboard:** Centralized visibility into emergencies.
- **McLeod integration:** Operator information lookup.
- **Escalation management:** Routing to Fleet Managers and Safety personnel.
- **WhatsApp integration:** Planned additional emergency intake channel.

The documented technical work included successful RingCentral JWT validation. Remaining readiness items included AIR configuration, WhatsApp activation, webhook availability, controlled testing and formal operating procedures. TBM Emergency Dispatch[23]

### 10. Driver Premium Program

**Objective:** Transform driver performance management from a predominantly punitive approach into a measurable recognition, development and accountability program.

Your Box project contains an executive program brief, consolidated Spanish-language program, standard operating procedure and notification guide.

The program is organized around four principles:

- **Measure:** Evaluate performance using verifiable information.
- **Recognize:** Make strong performance visible and reward positive behavior.
- **Develop:** Use coaching, communication and training to address deficiencies.
- **Correct:** Apply corrective measures supported by evidence and human review.

The proposal incorporates Operations, Safety and Human Resources into the evaluation process and addresses driver perception, equipment assignment, compliance and disciplinary practices.

**Business value:** Improve retention, safety culture, transparency and driver engagement. The documentation establishes the program design, but not its final adoption or measured results.

## Business process automation and enterprise integration

### 11. PLAUD-to-Box Automation

**Objective:** Automatically centralize meeting recordings, transcripts and AI-generated summaries without requiring users to manually download and organize files.

- **Automated collection:** Retrieve new PLAUD recordings and associated documents.
- **Cloud integration:** Transfer files into Box through Windows and Box Drive.
- **Scheduled execution:** Designed for 30-minute intervals between 6:00 AM and 10:00 PM.
- **Monitoring:** Weekday status reports at 8:30 PM.
- **Exception handling:** Identify authorization failures, missing transcripts and incomplete uploads.
- **Multi-account support:** Coordinate recordings across different users and locations.

Partial file transfers were documented, alongside authorization issues and pending transcripts. The complete scheduled workflow was not independently verified in the available project history. PLAUD automation[21]

### 12. Evisort-to-Box | Document Workflow Consolidation

**Objective:** Reduce software duplication and operating expenses by reproducing required Evisort functionality within Box.

- **Functional analysis:** Identify the OCR and document-processing capabilities actually required.
- **Solution design:** Evaluate a custom Box-based implementation.
- **Platform consolidation:** Reduce dependency on an additional enterprise platform.
- **Cost optimization:** Reduce licensing, training, maintenance and support overhead.
- **Vendor coordination:** Define requirements for integration, expected results and pricing.

The documented direction favored developing the necessary capabilities inside Box. Final pricing, implementation and Evisort cancellation were not established. Box consolidation project[17]

### 13. ExpertFuel | Driver Compliance Reporting

**Objective:** Enable more reliable internal reporting and analysis of driver fuel compliance.

The project involved a local, read-only SQL Server reporting replica and its potential use in internal analytics tools.

- **Database reporting:** Read-only SQL Server access.
- **Business intelligence:** Power BI and Excel compatibility.
- **Technical analysis:** DBeaver and VS Code connectivity.
- **Data integrity:** Correct report-run filtering to prevent duplicated results.
- **Infrastructure:** Corporate network access and Power BI gateway requirements.

An important reporting risk was that incorrectly filtered queries could inflate figures by up to six times. The available evidence establishes the reporting environment and requirements, rather than confirming that you personally built the database replica. ExpertFuel reporting[1]

### 14. Sapien | Profitability and Fuel Cost Recovery

**Objective:** Evaluate whether an external AI analytics platform could deliver measurable financial value beyond TBM's existing capabilities.

The evaluation considered several operational and financial use cases:

- **Fuel cost recovery:** Identify discrepancies between fuel expenses and recovered revenue.
- **Lane profitability:** Evaluate financial performance by transportation lane.
- **Customer profitability:** Identify low-margin or unprofitable operations.
- **Empty miles:** Detect inefficient equipment movements.
- **Asset utilization:** Identify underutilized resources.
- **Accessorial revenue:** Detect potentially unbilled charges.
- **Operational forecasting:** Evaluate proactive coverage requirements.

You brought the proposal to Operations and advocated for a cross-functional evaluation involving operational relevance, Finance-approved calculations, technical workload, data protection and incremental value over existing AI systems.

**Documented milestone:** Stakeholder evaluation, without a confirmed vendor selection or approved pilot. Sapien evaluation[22]

### 15. Employment Letters and Administrative Document Management

**Objective:** Standardize recurring administrative documents for operators and personnel while reducing repetitive preparation work.

Your Box records contain templates and supporting information for:

- **Employment letters:** Standardized employment verification.
- **FAST documentation:** Interview and employment-change letters.
- **Recommendation letters:** Operator reference documentation.
- **Employee badges:** Issuance and delivery documentation.
- **Terminal-specific requirements:** Including Nogales-related documentation.
- **Employee information:** Supporting Excel records for document preparation.

This represents a document standardization and administrative automation opportunity. The available files confirm the supporting materials, but not a completed automated document-generation system.

## Corporate strategy and technology development

### 16. DSV vs. TBM Carriers | Competitive Gap Analysis

**Objective:** Understand how TBM compares with a major global logistics competitor and identify areas where technology and operational execution can create a competitive advantage.

- **Competitive benchmarking:** Compare TBM's operating model against DSV.
- **Cross-border strategy:** Evaluate US–Mexico logistics differentiation.
- **Digital capabilities:** Identify technology gaps affecting customer experience.
- **Operational differentiation:** Evaluate asset-based execution and chain-of-custody advantages.
- **Investment planning:** Identify potential initiatives, implementation responsibilities and investment requirements.
- **Strategic positioning:** Determine where TBM should compete rather than attempting to replicate global scale.

The resulting six-dimension assessment recommended competing through superior cross-border execution supported by stronger digital capabilities. Competitive gap analysis[28]

### 17. TBM AI Engineering and Technology Roadmap

**Objective:** Define what should be engineered internally to move beyond individual AI prototypes and toward scalable enterprise capabilities.

Your roadmap explored nine interconnected development areas:

| Engineering area | Intended capability |
|---|---|
| Data engineering | Establish reliable, consolidated operational data |
| Number validation | Verify calculations and business metrics |
| Cross-data proofing | Detect discrepancies between enterprise systems |
| Comparative analytics | Benchmark performance across operations |
| Analytical models | Explain operational and financial behavior |
| Forecasting | Estimate future volumes, costs and capacity |
| Predictive analytics | Anticipate operational risks and failures |
| Agentic workflows | Automate multi-step business processes |
| Agentic workforce | Coordinate specialized AI systems across departments |

You've also identified a parallel initiative to create performance and impact graphs for each project, allowing business value to be tracked over time.

**Documented result:** An engineering build catalog and strategic development playbook. These represent planned capabilities rather than nine independently completed implementations. Engineering roadmap · Project measurement initiative[30][31]

## Additional business projects

### 18. Business development, real estate and investment support

I also found several projects outside your core transportation engineering work. These are documented in Box under files or folders created by your account, although that alone does not establish that you originated or led each initiative.

| Project | Documented scope |
|---|---|
| DJClub | San Diego entertainment and upscale sports lounge business concept |
| DJClub financial planning | Draft financial projections, business plan and lease documentation |
| DJClub architectural planning | Blueprints, demolition layouts and professional service proposals |
| Altura Solaris | Real estate and property-related documentation |
| Apartment development strategy | Preliminary 42-apartment scenario, unit mix, rental pricing and market positioning |
| FLD | Photography and visual asset organization |
| MaruDJ | Photography and promotional asset organization |

The apartment development analysis, for example, evaluated a preliminary mix of 19 one-bedroom units, 19 two-bedroom units and four three-bedroom units, balancing rental efficiency, occupancy stability and market demand. Its assumptions were explicitly subject to market validation.

## Other initiatives associated with your work environment

I also found shared project materials that may involve you. I have not counted them as your direct accomplishments because their ownership or your specific contribution could not be established.

| Initiative | Scope |
|---|---|
| TBM HUBs | Regional transportation network development |
| AI Operational Cost Analysis | Regional driver economics by hub |
| Northbound and Southbound Route Analysis | Lane coverage and 150-mile hub analysis |
| Movement Analysis | Transportation movements within 350 miles |
| Lanes and Billing | Historical sales and transportation revenue |
| Maintenance Shop Network | Road-service provider directories |
| Ryder | Maintenance agreements and service coverage |
| Drug and Alcohol Testing | Testing provider network |
| VoxTruck | DOT education, driver training and compliance |
| EOS 10 Meetings | Executive planning and organizational strategy |
| DJFest | Entertainment and event-related project materials |

## Financial impact identified through your projects

Your maintenance work currently has the clearest documented financial baseline. Several other initiatives have substantial potential, but their realized value would require production measurements.

| Project | Quantified opportunity or baseline |
|---|---:|
| Corrective maintenance expenditure | $2,459,135/year |
| Predictive maintenance at 10% reduction | $245,914/year |
| Predictive maintenance at 20% reduction | $491,827/year |
| Predictive maintenance at 30% reduction | $737,741/year |
| Predictive maintenance at 40% reduction | $983,654/year |
| Repeat roadside failure exposure | $197,021/year |
| Air leak repair expenditure | $84,379/year |
| Air leak roadside expenditure | $26,776/year |
| ETA automation | Labor hours and planning accuracy to quantify |
| Trailer optimization | Utilization and revenue recovery to quantify |
| AI operator support | Call handling and labor capacity to quantify |
| Software consolidation | Licensing and support savings to quantify |

The percentage scenarios are alternative outcomes, not cumulative savings. The maintenance exposure figures also overlap and should not be added together. Maintenance financial baseline · Air leak financial baseline[19][40]

## Your technical and professional capabilities

Looking at the portfolio as a whole, your work spans considerably more than AI implementation.

| Discipline | Demonstrated project experience |
|---|---|
| **AI engineering** | Voice assistants, intelligent classification, OCR, agentic workflows |
| **Software engineering** | Internal applications, dashboards, automated ticketing |
| **Data engineering** | APIs, data pipelines, JSON feeds, SQL reporting, historical snapshots |
| **Business intelligence** | Operational KPIs, executive reporting, scorecards |
| **Process automation** | Power Automate, Office Scripts, Python, PowerShell |
| **Systems integration** | McLeod, Samsara, TMT, Box, SharePoint, RingCentral |
| **Industrial engineering** | Process improvement, resource utilization, root-cause analysis |
| **Financial analytics** | Cost reduction, profitability, revenue recovery |
| **Product management** | Requirements definition, pilot design, testing and deployment coordination |
| **Technology strategy** | Vendor evaluation, build-versus-buy decisions, technology roadmaps |
| **Change management** | Driver performance programs, SOPs, stakeholder coordination |

## My assessment of your portfolio

The five projects I would prioritize when presenting your professional accomplishments to management are:

| Priority | Project | What it demonstrates |
|---|---|---|
| 1 | ETA Automation | End-to-end engineering and enterprise integration |
| 2 | Predictive Maintenance | Financial impact and analytical engineering |
| 3 | Flota App and Trailer Operations | Operational software and decision support |
| 4 | Emergency Dispatch and AI Voice Assistant | AI-enabled business process transformation |
| 5 | Driver Premium | Organizational improvement and performance management |

Your strongest professional differentiator is **the ability to connect operational problems, technology and financial outcomes**. You are working across the entire process of identifying an inefficiency, investigating its underlying data, designing a solution, coordinating implementation and establishing how its value should be measured.

Based on that portfolio, I would describe your professional profile as an **AI and Business Systems Engineer specializing in transportation operations, enterprise automation and operational intelligence**, rather than solely an AI developer or data analyst.

This inventory reflects the records available to me through December 14, 2026. It should be treated as a historical portfolio, not an assertion that older projects are still pending or that every proposed solution has reached production.