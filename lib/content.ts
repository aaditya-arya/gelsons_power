export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  "https://gelsons-power-solutions-redesign.aksharconsultancy13.chatgpt.site"
).replace(/\/$/, "");
export const INDEXING_ENABLED = process.env.INDEXING_ENABLED === "true";
export const phone = {
  display: "+91 85111 27348",
  href: "tel:+918511127348",
  e164: "+918511127348",
};
export const whatsapp = {
  display: "+91 85111 27347",
  href: "https://wa.me/918511127347",
};
export const email = "gelsonspower.ahm@gmail.com";
export const address =
  "Shed No. 56, Gopal Charan Industrial Globe, near Kathwada G.I.D.C. Road No. 5, Kathwada, Ahmedabad, Gujarat 382430";
export const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Gelsons+Power+Solutions+Gopal+Charan+Industrial+Globe+Kathwada+Ahmedabad";
export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d29377.769223994932!2d72.6916875403921!3d23.015650786851452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s56%2C%20Gopal%20charan%20industrial%20Globe%2C%20Road%20no.5%2C%20Kathwada%20GIDC%2C%20Kathwada%2C%20Ahmedabad-382430!5e0!3m2!1sen!2sin!4v1671457131342!5m2!1sen!2sin";
export const categories = [
  {
    slug: "online-ups",
    name: "Online UPS systems",
    short: "Online UPS",
    label: "Uninterrupted power",
    image: "ups.jpg",
    intro:
      "Keep essential equipment running when mains power is interrupted. Explore online, rack-mounted and three-phase UPS options with a configuration matched to your equipment and required backup time.",
    options: [
      "Online UPS systems",
      "Rack-mounted UPS",
      "Single-phase UPS",
      "Three-phase UPS",
      "Line-interactive UPS",
    ],
    checklist: [
      "Connected equipment and load in watts",
      "Single-phase or three-phase supply",
      "Required backup duration",
      "Existing UPS and battery details",
      "Installation space and ventilation",
    ],
    question: "Does a higher kVA rating mean longer backup?",
    answer:
      "UPS capacity and backup duration are different. Runtime also depends on battery capacity, battery condition and connected load. Discuss both load and runtime when requesting a configuration.",
  },
  {
    slug: "ups-inverter-batteries",
    name: "UPS & inverter batteries",
    short: "Batteries",
    label: "Backup that goes further",
    image: "battery.jpg",
    intro:
      "Build a battery bank around the backup you need. Explore SMF, VRLA and tubular batteries for UPS and inverter applications, with compatibility checked against your existing system.",
    options: [
      "SMF and VRLA batteries",
      "Tubular inverter batteries",
      "UPS battery banks",
      "Industrial batteries",
      "Battery replacement",
    ],
    checklist: [
      "UPS or inverter make and model",
      "Existing battery voltage and Ah rating",
      "Number of batteries in the bank",
      "Required backup duration",
      "Battery age and replacement reason",
    ],
    question: "Can I replace a UPS battery with any battery?",
    answer:
      "Battery voltage, capacity, chemistry, physical dimensions and the charger must be compatible with the UPS. Share the model and existing battery specifications before selecting a replacement.",
  },
  {
    slug: "servo-voltage-stabilizers",
    name: "Servo voltage stabilizers",
    short: "Voltage stabilizers",
    label: "Keep voltage in balance",
    image: "stabilizer.jpg",
    intro:
      "Address fluctuating supply voltage with a stabilizer selected for the site. Discuss input conditions, required output and connected equipment before choosing a single-phase or three-phase configuration.",
    options: [
      "Servo voltage stabilizers",
      "Three-phase stabilizers",
      "Air-cooled servo stabilizers",
      "Digital voltage stabilizers",
      "Automatic voltage regulators",
    ],
    checklist: [
      "Measured input voltage range",
      "Required output voltage",
      "Connected load and starting current",
      "Single-phase or three-phase connection",
      "Installation conditions and ventilation",
    ],
    question: "Does a stabilizer provide battery backup?",
    answer:
      "A voltage stabilizer regulates supply voltage within its operating range. It does not store energy for a power outage. Discuss a UPS or inverter if you also need backup.",
  },
  {
    slug: "inverters",
    name: "Inverters & home UPS",
    short: "Inverters",
    label: "Everyday power continuity",
    image: "inverter.jpg",
    intro:
      "Keep selected everyday essentials powered during an outage. Choose an inverter and battery combination based on your appliances, their starting loads and the backup duration you need.",
    options: [
      "Sine wave inverters",
      "Home UPS inverters",
      "Digital inverter systems",
      "Solar inverter enquiries",
    ],
    checklist: [
      "Appliances to be connected",
      "Running load and starting load",
      "Required backup duration",
      "Existing battery specifications",
      "Available space and ventilation",
    ],
    question: "Can an inverter run every appliance in a home?",
    answer:
      "That depends on its rated capacity, surge capability and battery bank. Start with the essential appliances you need during an outage and discuss their combined requirements.",
  },
  {
    slug: "isolation-transformers",
    name: "Isolation transformers",
    short: "Transformers",
    label: "Power, properly separated",
    image: "transformer.jpg",
    intro:
      "Explore isolation transformer options for applications requiring electrical separation between supply and load. Specify the equipment, input and output voltage, phase and rating before selection.",
    options: [
      "Single-phase isolation transformers",
      "Three-phase isolation transformers",
      "Ultra isolation transformers",
      "Constant voltage transformer enquiries",
    ],
    checklist: [
      "Input and output voltage",
      "Connected load and kVA requirement",
      "Single-phase or three-phase supply",
      "Application and isolation requirement",
      "Installation conditions and space",
    ],
    question: "Is an isolation transformer the same as a voltage stabilizer?",
    answer:
      "They serve different purposes. An isolation transformer provides electrical separation, while a stabilizer regulates fluctuating voltage. Discuss the issue at your site before choosing equipment.",
  },
];
export const services = [
  {
    id: "ups-service",
    href: "/product/online-ups-repairing-services/",
    title: "UPS servicing",
    text: "Keep your UPS in working order with servicing for existing equipment, across makes and capacities.",
    detail:
      "Discuss inspection, preventive maintenance and battery condition checks. Share your UPS make, capacity and site location so the team can confirm the suitable service scope.",
  },
  {
    id: "ups-repair",
    href: "/catalogue/repairing-service/",
    title: "UPS repairs",
    text: "Discuss faults, alarms, shutdowns or reduced performance. Share the make, model and symptoms to help identify the next step.",
    detail:
      "Before calling, note the fault code, when the issue occurs, the connected load and any recent changes. Avoid opening live equipment or bypassing protective devices.",
  },
  {
    id: "amc",
    href: "/catalogue/amc-service/",
    title: "Annual maintenance contracts",
    text: "Plan ongoing attention for your UPS system. Discuss maintenance scope, equipment condition and service requirements.",
    detail:
      "Ask what is included in the proposed contract: inspection visits, battery checks, parts, response arrangements and exclusions. Contract scope and availability are confirmed during the enquiry.",
  },
  {
    id: "battery-replacement",
    href: "/catalogue/ups-battery/",
    title: "Battery replacement",
    text: "Restore your backup plan with batteries matched to the system. Start with the existing battery rating and UPS model.",
    detail:
      "A shorter runtime may relate to battery condition, load or charging. Share the battery age, voltage, Ah rating and quantity so replacement options can be discussed.",
  },
  {
    id: "ups-rental",
    href: "/catalogue/ups-rental-service/",
    title: "UPS rental & used UPS enquiries",
    text: "Discuss temporary backup requirements and used UPS equipment. Share your connected load, installation location and the period you need cover for.",
    detail:
      "Confirm the available equipment, battery configuration, rental period, installation arrangements and charges by phone. The existing range includes used online UPS listings; availability and terms depend on the requirement.",
  },
];
export const homeFaqs = [
  {
    q: "Which power backup solution does my business need?",
    a: "Start with what must stay running, the connected load and the backup duration you need. UPS systems, inverters and voltage stabilizers solve different problems. Call with your requirements to discuss suitable options.",
  },
  {
    q: "Where is Gelsons Power Solutions located?",
    a: "We are based in Kathwada, Ahmedabad, Gujarat. Our facility is at Shed No. 56, Gopal Charan Industrial Globe, near Kathwada G.I.D.C. Road No. 5. Please call before visiting.",
  },
  {
    q: "Can I enquire about UPS repair or maintenance?",
    a: "Yes. Discuss UPS servicing, repairs, annual maintenance contracts and replacement batteries. Keep the equipment make, model, fault code and site location ready when you call.",
  },
  {
    q: "How do I request a quotation?",
    a: "Call +91 85111 27348 with the product category, connected load, backup duration and location. If replacing equipment, keep the existing model and rating available. Pricing and availability are confirmed by phone.",
  },
];
export const guides = [
  {
    slug: "choosing-a-ups",
    title: "What to know before choosing a UPS",
    tag: "UPS selection",
    description:
      "A practical enquiry checklist covering load, capacity, phase and backup duration.",
    sections: [
      [
        "Start with essential loads",
        "List the equipment that must keep running during an outage. Record its rated power in watts and identify equipment with a high starting load. An actual load measurement is more useful than guessing from the number of devices.",
      ],
      [
        "Separate capacity from runtime",
        "Capacity determines the load a UPS can support. Runtime depends on the battery bank and connected load. Ask for a configuration that addresses both, rather than selecting on kVA alone.",
      ],
      [
        "Check your site",
        "Confirm the incoming supply phase, installation space, ventilation and access. Share existing UPS details and discuss compatibility with the equipment you plan to connect.",
      ],
      [
        "Prepare a useful enquiry",
        "Have your equipment list, connected load, desired runtime, supply phase and site location ready. Ask about the proposed model, battery configuration, warranty terms and maintenance requirements.",
      ],
    ],
  },
  {
    slug: "battery-replacement-checklist",
    title: "Your UPS battery replacement checklist",
    tag: "Battery care",
    description:
      "The details to gather before replacing batteries in an existing UPS or inverter.",
    sections: [
      [
        "Record the existing configuration",
        "Note the UPS or inverter make and model, battery voltage, Ah rating and number of batteries. A photo of the equipment labels can help you capture the details accurately.",
      ],
      [
        "Describe the change in performance",
        "Explain whether runtime has reduced gradually, alarms have appeared or the system fails to provide backup. Include any changes to the connected load.",
      ],
      [
        "Confirm compatibility",
        "Ask for batteries compatible with system voltage, charging characteristics and intended runtime. Physical size, terminals and installation conditions also matter.",
      ],
      [
        "Plan safe replacement",
        "Battery banks can deliver high fault currents. Arrange replacement with a competent technician and discuss collection or recycling of old batteries through an appropriate channel.",
      ],
    ],
  },
  {
    slug: "ups-vs-voltage-stabilizer",
    title: "UPS or stabilizer: which problem are you solving?",
    tag: "Power basics",
    description:
      "Understand the different roles of backup power and voltage regulation before you enquire.",
    sections: [
      [
        "Identify the power issue",
        "A complete power cut, fluctuating voltage and electrical noise are different issues. Describe what happens at your site and which equipment is affected before selecting a product.",
      ],
      [
        "When you need backup",
        "A UPS uses stored energy to support connected equipment when mains power is interrupted. Backup duration depends on battery configuration and load.",
      ],
      [
        "When you need voltage regulation",
        "A stabilizer regulates voltage within a specified input range. It does not provide stored energy during an outage. Input measurements and load information help determine the appropriate configuration.",
      ],
      [
        "When the solution needs a closer look",
        "Some installations need more than one type of power equipment. Compatibility, earthing, protection and installation should be assessed by a qualified professional. Share your site conditions when you call.",
      ],
    ],
  },
];
