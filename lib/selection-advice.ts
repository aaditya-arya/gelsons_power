export const selectionAdvice: Record<
  string,
  { title: string; paragraphs: string[]; checks: string[]; guide: string }
> = {
  ups: {
    title: "Choose a UPS around your equipment and backup time.",
    paragraphs: [
      "A UPS enquiry starts with what must stay running: computers, networking, office equipment or a larger installation. Share the connected load, supply phase and the time you need to continue operating or shut down. Capacity and battery runtime are separate parts of the configuration.",
      "Compare the model and listed specifications before discussing the battery bank, installation space and service arrangements. If you are replacing an existing system, keep its rating label and battery details ready. Gelsons Power Solutions in Kathwada, Ahmedabad can discuss the listed range and the information needed for a quotation.",
    ],
    checks: [
      "Equipment list and connected load",
      "Input/output phase and existing UPS model",
      "Required backup duration",
      "Battery configuration, installation and warranty scope",
    ],
    guide: "choosing-a-ups",
  },
  batteries: {
    title: "Match the replacement battery to the complete system.",
    paragraphs: [
      "Battery selection involves more than an Ah rating. The voltage, battery type, dimensions, terminals and charger compatibility all matter when replacing a UPS, inverter or equipment battery. Note the number of batteries in the existing bank and share the system make and model.",
      "The catalogue includes SMF, tubular, industrial and specialist battery listings. Use the published details to build a shortlist, then confirm the exact model, warranty terms, quantity and delivery arrangements by phone. Backup duration depends on the connected load as well as the battery configuration and condition.",
    ],
    checks: [
      "System make and model",
      "Existing battery voltage, Ah rating and quantity",
      "Dimensions and terminal arrangement",
      "Required runtime and replacement schedule",
    ],
    guide: "battery-replacement-checklist",
  },
  inverters: {
    title: "Start with the appliances you actually need during an outage.",
    paragraphs: [
      "List your essential appliances and how long you want to run them. Share any existing inverter and battery details so that the proposed combination can be checked together. Product names alone do not establish whether a particular inverter suits your installation.",
      "Explore home, sine wave and other inverter listings, compare the published ratings and ask about the exact battery pairing. Confirm installation, warranty, current pricing and what is included in the quotation before ordering. For equipment that needs a UPS, discuss that requirement separately from household backup.",
    ],
    checks: [
      "Essential appliances and load",
      "Required backup duration",
      "Existing inverter and battery details",
      "Installation requirements and quotation inclusions",
    ],
    guide: "ups-vs-voltage-stabilizer",
  },
  "power-quality": {
    title: "Describe the voltage problem before choosing the equipment.",
    paragraphs: [
      "Share the equipment you want to protect, its load rating and the incoming supply conditions. Single-phase and three-phase requirements, the operating voltage range and the installation environment affect the enquiry. The catalogue brings together servo stabilizers, voltage regulators and related power-quality equipment.",
      "A stabilizer addresses voltage regulation; it does not provide battery backup during a power cut. If you need both continuity and voltage protection, discuss the complete requirement. Review the listed model and ratings, then confirm the appropriate configuration and installation scope with the team.",
    ],
    checks: [
      "Connected equipment and load rating",
      "Supply phase and observed voltage conditions",
      "Existing stabilizer or regulator details",
      "Installation environment and service requirement",
    ],
    guide: "ups-vs-voltage-stabilizer",
  },
  transformers: {
    title: "Define the isolation requirement and electrical ratings.",
    paragraphs: [
      "Isolation transformer selection depends on the application and the electrical configuration. Keep the equipment information, input and output voltage, supply phase and load rating ready. Single-phase, three-phase and ultra isolation transformer listings provide starting points for a more specific discussion.",
      "Review the published specifications and explain why isolation is required at the site. Confirm the exact design, installation arrangement, quotation inclusions and delivery before ordering. Share any existing transformer nameplate details when making a replacement enquiry.",
    ],
    checks: [
      "Application and reason for isolation",
      "Input/output voltage and phase",
      "Connected load rating",
      "Existing equipment and installation space",
    ],
    guide: "ups-vs-voltage-stabilizer",
  },
  services: {
    title: "Make the service scope clear before making arrangements.",
    paragraphs: [
      "For UPS repair or maintenance, describe the fault or performance change and keep the make, model, rating and alarm information ready. Share your site location and explain whether the enquiry is for a one-time repair, battery replacement or an annual maintenance arrangement.",
      "For rental requirements, include the load, required period and installation location. Confirm availability, visits, parts, battery coverage, charges and exclusions directly with the team. Service and rental listings are enquiry starting points; schedules and commercial terms are agreed for the particular requirement.",
    ],
    checks: [
      "Equipment make, model and rating",
      "Fault code, alarm or performance change",
      "Site location and required dates",
      "Visits, parts, charges and exclusions",
    ],
    guide: "battery-replacement-checklist",
  },
};
