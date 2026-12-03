export const BUSBAR_DUCT_TOOL_URL = "https://dutos.bwot.tech";

export const busbarDuctMethodSteps = Object.freeze([
  Object.freeze({
    number: "01",
    title: "Encode the reference report",
    copy: "Reproduce the report's formulas, factors and criteria as an engine. Arithmetic slips are corrected, not copied, and are kept as validation findings.",
  }),
  Object.freeze({
    number: "02",
    title: "Run the standard alongside",
    copy: "Evaluate the same case with IEC 60865-1 rules and show both methods side by side, with every differing value marked.",
  }),
  Object.freeze({
    number: "03",
    title: "Show the working behind each value",
    copy: "Attach to each value its numbered equation, the substituted values, a symbol legend, the units and the source it comes from.",
  }),
  Object.freeze({
    number: "04",
    title: "Audit, size and compare",
    copy: "Compare declared values with the recalculation, search for maximum spans or minimum conductors, compare scenarios and issue an A4 report.",
  }),
]);

export const busbarDuctMetrics = Object.freeze([
  Object.freeze({
    label: "Automated tests",
    value: "28",
    note: "Both reference cases encoded as tests",
  }),
  Object.freeze({
    label: "Reference cases",
    value: "2",
    note: "Third-party LV report and a published MV example",
  }),
  Object.freeze({
    label: "Divergences found",
    value: "16",
    note: "In the LV report; 3 change the verdict",
  }),
  Object.freeze({
    label: "Ampacity overstated",
    value: "2.6×",
    note: "10,688 A reported, about 4,030 A recalculated",
  }),
]);

export const busbarDuctFindings = Object.freeze([
  Object.freeze({
    finding: "Ampacity formula fed with the area and perimeter of the whole bar group, plus a factor that already accounts for the number of bars",
    source: "Third-party LV report",
    effect: "Rated current overstated about 2.6 times. The temperature rise at rated current becomes about 41 °C instead of about 8 °C, still within the limits.",
    changesVerdict: false,
  }),
  Object.freeze({
    finding: "Resultant force at the flexible-connector fixing point never checked against the insulator rating",
    source: "Third-party LV report",
    effect: "10.7 kN against an insulator rated at 6 kN. The check fails even under the report's own method.",
    changesVerdict: true,
  }),
  Object.freeze({
    finding: "Support force factor VF·Vr taken from a rule not found in IEC 60865-1",
    source: "Third-party LV report",
    effect: "Under the standard's rule, the force on the support reaches 120 % of its capacity with a safety factor of 4.",
    changesVerdict: true,
  }),
  Object.freeze({
    finding: "Flexible-connector sag under short circuit computed with inconsistent units",
    source: "Third-party LV report",
    effect: "A dimensionally consistent form gives more than 60 mm against the 30 mm limit adopted.",
    changesVerdict: true,
  }),
  Object.freeze({
    finding: "Short-circuit temperature rise",
    source: "Third-party LV report",
    effect: "The stated formula and data give 5.3 K, not 3.48 K.",
    changesVerdict: false,
  }),
  Object.freeze({
    finding: "Natural frequency computed with the mass of one bar and the moment of inertia of the whole bar group",
    source: "Published MV guide example and the LV report",
    effect: "Frequency overstated by the square root of the number of bars: 406 Hz instead of about 287 Hz for two bars.",
    changesVerdict: false,
  }),
  Object.freeze({
    finding: "Conditions coefficient K = 1.44 used in the calculation while the listed factors multiply to 1.80",
    source: "Published MV guide example",
    effect: "Internal inconsistency; the printed result matches K = 1.44.",
    changesVerdict: false,
  }),
]);

export const busbarDuctAssumptions = Object.freeze([
  "Rigid copper busbars, bars of one phase stacked across their thickness with a gap equal to the thickness unless stated otherwise.",
  "Three-phase short circuit, with the central phase as the most stressed conductor.",
  "Adiabatic short-circuit heating, valid for durations from 1 to 3 seconds.",
  "Air clearances from IEC 60071-2 Table A.1 by lightning impulse level, with altitude correction above 1,000 m.",
  "Table-derived factors are applied automatically; any manual override requires a reason and is printed in the report.",
]);

export const busbarDuctLimitations = Object.freeze([
  "IEC 60865-1 factors (α, β, the VF·Vr curve and the natural frequency) are provisional until checked against the text of the standard, which is itself under revision.",
  "LV clearances follow IEC 61439-1 values recalled without the source text and are marked as provisional.",
  "Creepage distance, internal arc, type tests and flexible substation conductors are not covered.",
  "The two reference cases come from one third-party report and one published example; no tested switchgear data was available.",
  "The interface and the issued report are in Portuguese.",
]);

export const busbarDuctDemonstrates = Object.freeze([
  "A calculation report can be rebuilt as a tested engine in which every value traces back to an equation, substituted values and a source.",
  "Running a reference method and the standard side by side exposes where a report departs from the standard and whether that changes the verdict.",
  "Errors in a widely copied design guide example propagate into real calculation reports.",
  "The same engine extends from LV ducts to MV switchgear busbars up to 36 kV.",
]);

export const busbarDuctDoesNotDemonstrate = Object.freeze([
  "Certification or compliance of any equipment.",
  "That a busbar system is safe without review and signature by a responsible engineer.",
  "Agreement with type-test results.",
  "That the provisional IEC 60865-1 parameters match the published standard.",
]);

export const busbarDuctReferences = Object.freeze([
  Object.freeze({
    title: "Medium Voltage Technical Guide: Basics for MV design",
    authors: "Schneider Electric",
    source: "Schneider Electric",
    detail: "Busbar calculation chapter, worked example, insulation levels and air-clearance table.",
    href: "https://www.se.com/nz/en/work/products/product-launch/medium-voltage-technical-guide",
    linkLabel: "Publisher page",
  }),
  Object.freeze({
    title: "IEC 60865-1:2011 Short-circuit currents - Calculation of effects - Part 1",
    authors: "International Electrotechnical Commission",
    source: "IEC Webstore",
    detail: "Definitions and calculation methods for mechanical and thermal effects.",
    href: "https://webstore.iec.ch/en/publication/3729",
    linkLabel: "IEC publication 3729",
  }),
  Object.freeze({
    title: "prEN IEC 60865-1:2026 (draft revision)",
    authors: "CENELEC / IEC",
    source: "iTeh Standards",
    detail: "Revision in progress; the provisional parameters will be checked against the new edition.",
    href: "https://standards.iteh.ai/catalog/standards/sist/cab43b7b-403c-4844-aec0-0570a1e416df/osist-pren-iec-60865-1-2026",
    linkLabel: "Draft listing",
  }),
]);
