import posts from "./blog-posts.json";

export const blogPosts = posts;
export type BlogPost = (typeof posts)[number];
export const blogTopics = [
  { id: "inverter", name: "Inverter problems" },
  { id: "battery", name: "Battery & backup" },
  { id: "ups", name: "UPS troubleshooting" },
  { id: "services", name: "Service, AMC & rental" },
  { id: "selection", name: "Choosing & protecting equipment" },
];
export const blogDate = "2026-11-28";
export const blogSources: Record<string, { title: string; url: string; note: string }> = {
  microtek: {
    title: "Microtek Solar PCU MPPT 5 kVA user manual",
    url: "https://cms.microtek.in/upload/product/MANUAL-002-516--MPPT-5KVA-48V-V1-ccf-1751707129819.pdf",
    note: "Model-specific examples of no response, low battery, fan and temperature faults. Codes and procedures differ between models.",
  },
  luminousManual: {
    title: "Luminous Solarverter 2 kVA / 3 kVA user manual",
    url: "https://manuals.luminousindia.com/manuals/solarverter2000va.pdf",
    note: "Examples of inverter status indicators and alarms; use the manual for your exact inverter.",
  },
  exideCharging: {
    title: "Exide inverter and Home UPS questions",
    url: "https://www.exidecare.com/faq/inverter-faq",
    note: "Battery charging depends on the battery, state of charge and charger. Brand examples are not universal charging times.",
  },
  luminousCare: {
    title: "Luminous inverter battery maintenance guide",
    url: "https://www.luminousindia.com/blogs/inverter-battery-maintenance-guide-tips-longer-life",
    note: "Battery care, ventilation and changes in condition or backup that deserve inspection.",
  },
  luminousWater: {
    title: "Luminous inverter battery water guide",
    url: "https://www.luminousindia.com/blogs/inverter-battery-water-everything-you-need-know",
    note: "Water requirements depend on battery construction. Sealed batteries must not be treated as refillable batteries.",
  },
  exideWarranty: {
    title: "Exide battery care and warranty terms",
    url: "https://www.exidecare.com/warranty_terms_and_conditions/batteries",
    note: "Manufacturer precautions include avoiding sparks, flames, short circuits and unsuitable additives. Check your own product warranty.",
  },
  apcAlarms: {
    title: "Schneider Electric: why an APC Back-UPS beeps",
    url: "https://www.se.com/us/en/faqs/FA158827/",
    note: "Different alarm conditions require different responses. The examples apply to the Back-UPS families described by the manufacturer.",
  },
  eatonTroubleshooting: {
    title: "Eaton UPS battery backup troubleshooting",
    url: "https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/troubleshooting-eaton-ups-battery-backup.html",
    note: "Checks include connected load, battery condition and battery-backed versus surge-only outlets on applicable models.",
  },
  apcBattery: {
    title: "Schneider Electric APC replacement battery selector",
    url: "https://www.se.com/us/en/work/products/tools/ups-replacement-battery-selector/?parent-subcategory-id=8070",
    note: "Use the complete UPS model to identify a compatible replacement. Published lifetimes depend on battery technology and use.",
  },
  apcLights: {
    title: "Schneider Electric: Back-UPS and Smart-UPS SC indicator lights",
    url: "https://www.se.com/us/en/faqs/FA158816/",
    note: "Shows why light colour alone does not identify a fault across all models.",
  },
  apcOnline: {
    title: "Schneider Electric Smart-UPS VT operating guide",
    url: "https://iportal.se.com/Contents/docs/UPS-AHIE-83NAUF_R0_EN.PDF",
    note: "Examples of online UPS load, battery, bypass and fault indications. It is not a procedure for other UPS models.",
  },
  apcFans: {
    title: "Schneider Electric Smart-UPS fan operation",
    url: "https://www.se.com/us/en/faqs/FA156553/",
    note: "Fan operation varies with UPS model, temperature, operating mode and load.",
  },
  eatonMaintenance: {
    title: "Eaton: UPS components that need preventive maintenance",
    url: "https://www.eaton.com/in/en-us/catalog/services/ups-services/top-five-preventive-maintenance-services-for-ups-health.html",
    note: "Explains maintenance needs across batteries, capacitors, airflow and electrical connections; service scope remains equipment-specific.",
  },
  eatonAgreements: {
    title: "Eaton service matters: support and service agreements",
    url: "https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/portfolio/eaton-service-matters-brochure-BR181001EN.PDF",
    note: "Illustrates differences between service plans and parts coverage. These are Eaton examples, not Gelsons contract terms.",
  },
  apcSelector: {
    title: "Schneider Electric UPS selection questions",
    url: "https://www.se.com/us/en/work/products/tools/ups-selector/",
    note: "UPS selection considers both the equipment load and the required battery runtime.",
  },
  apcRuntime: {
    title: "Schneider Electric: understanding UPS runtime graphs",
    url: "https://www.se.com/th/en/faqs/FA343240/",
    note: "Runtime graphs are estimates affected by the battery, load, charging and operating conditions.",
  },
  vguard: {
    title: "V-Guard stabilizer protection and delay example",
    url: "https://vguard.com/products/id4-ace-5540-ac-stabilizer-for-1-5-ton-inverter-ac-working-range-130-280v",
    note: "One manufacturer's example of high/low voltage cut-off and time delay. Voltage limits and features vary by stabilizer.",
  },
};

export function blogWordCount(post: BlogPost) {
  return [post.answer, ...post.intro, ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.checks]), ...post.faqs.flatMap((f) => [f.q, f.a])]
    .join(" ").trim().split(/\s+/).length;
}
export function blogTopicName(id: string) {
  return blogTopics.find((t) => t.id === id)?.name || "Power backup help";
}
