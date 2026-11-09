import data from "./catalogue.json";
export type FamilyId =
  | "ups"
  | "batteries"
  | "inverters"
  | "power-quality"
  | "transformers"
  | "services";
export type CatalogueProduct = (typeof data.products)[number];
export type CatalogueCategory = (typeof data.categories)[number];
export type MenuGroup = {
  id: string;
  name: string;
  categories: { slug: string; name: string; count: number }[];
};
export const catalogueProducts = data.products;
export const catalogueCategories = data.categories;
export const catalogueGroups = data.groups;
export const menuGroups: MenuGroup[] = data.groups.map((g) => ({
  ...g,
  categories: data.categories
    .filter((c) => c.family === g.id)
    .map((c) => ({ slug: c.slug, name: c.name, count: c.productIds.length })),
}));
export const getCategoryProducts = (slug: string) =>
  catalogueProducts.filter((p) => p.categorySlug === slug);
export const getFamilyProducts = (family: string) =>
  catalogueProducts.filter((p) => p.family === family);
export const familyForOverview: Record<string, FamilyId> = {
  "online-ups": "ups",
  "ups-inverter-batteries": "batteries",
  "servo-voltage-stabilizers": "power-quality",
  inverters: "inverters",
  "isolation-transformers": "transformers",
};
export const categoryDescriptions: Record<string, string> = {
  "online-ups":
    "Explore online UPS systems, single-phase and three-phase configurations, and specialist backup equipment. Compare the listed capacity, brand and model before discussing your load and runtime.",
  "inverter-batteries":
    "Explore inverter batteries, SMF backup batteries and related inverter equipment. Compare voltage, capacity and the listed application, then confirm compatibility with your installation.",
  "voltage-stabilizer":
    "Browse single-phase and three-phase voltage stabilizers, including servo, air-cooled and oil-cooled options, plus stabilizer repair enquiries.",
  "ups-battery":
    "Explore UPS batteries and battery-bank options from the existing range. Compare the listed battery capacity, voltage and brand before planning a replacement.",
  "servo-voltage-stabilizer":
    "Compare digital, automatic and air-cooled servo voltage stabilizer listings. Discuss supply voltage, connected load and phase requirements before selecting a configuration.",
  ups: "Browse rack-mounted, line-interactive and single-phase UPS listings alongside home UPS options. Confirm the exact model and backup configuration for your equipment.",
  "smf-battery":
    "Browse sealed maintenance-free battery listings for UPS and inverter applications. Check the voltage, Ah rating, terminals and system compatibility before replacement.",
  "ups-inverter":
    "Explore digital UPS systems, home inverters, sine wave inverters and solar inverter listings. Start with the appliances and backup duration you need.",
  "isolation-transformer":
    "Explore single-phase, three-phase and ultra isolation transformer listings. Confirm the input/output voltage, load rating and isolation requirement for your application.",
  "tubular-battery":
    "Compare tubular and lead-acid battery listings for backup applications. Discuss battery capacity, maintenance needs and compatibility with your inverter.",
  "computer-ups":
    "Explore computer UPS options for desks, networking and office equipment. Share the equipment load and the time needed to keep working or shut down safely.",
  "sine-wave-inverter":
    "Browse sine wave inverter and UPS listings. Confirm the load rating, battery configuration and connected appliances when requesting a recommendation.",
  "exide-battery":
    "Explore Exide SMF and industrial battery listings. Compare listed capacity and voltage, then confirm the exact model, warranty and availability.",
  "golf-cart-batteries":
    "Explore Trojan and Exide golf-cart battery listings. Share the cart model, battery-bank voltage, quantity and existing battery dimensions before replacement.",
  "delta-online-ups":
    "Explore the Delta online UPS listing and its published technical details. Confirm the exact model, connected load and required battery configuration by phone.",
  "home-inverter":
    "Explore home inverter equipment for selected essential appliances. Discuss running loads, starting loads and the backup duration required at your site.",
  "traction-battery":
    "Explore the Eternity traction battery listing for equipment requiring a compatible traction battery. Confirm the voltage, capacity, dimensions and connector requirements.",
  "ups-rental-service":
    "Discuss used UPS and rental requirements. Share the equipment load, required duration and installation location to confirm available arrangements and commercial terms.",
  "igbt-online-ups":
    "Explore the IGBT online UPS listing. Review the published rating and application, then discuss the appropriate configuration for your equipment.",
  "lead-acid-battery":
    "Explore sealed lead-acid battery options. Confirm the existing equipment model, battery voltage and Ah rating before choosing a replacement.",
  "microtek-inverters":
    "Explore the Microtek sine wave inverter listing. Share the appliances, required runtime and existing battery details to discuss compatibility.",
  "repairing-service":
    "Discuss UPS repair requirements, including faults, alarms and reduced performance. Keep the equipment make, model and fault code available when calling.",
  "power-capacitor":
    "Explore the power factor capacitor listing. Confirm the electrical rating, application and installation requirements with a qualified professional before selection.",
  "uninterruptible-power-supply":
    "Explore the UTL online UPS listing and its published specifications. Discuss the connected load, supply phase and battery backup requirement.",
  "amc-service":
    "Discuss an annual maintenance contract for your UPS equipment. Confirm the service scope, visits, parts, response arrangements and exclusions before agreement.",
  "automatic-voltage-regulator":
    "Explore the automatic voltage regulator listing. Share the input voltage conditions and connected equipment to discuss a suitable configuration.",
  battery:
    "Explore the Exide UPS battery listing. Confirm the battery-bank voltage, capacity, quantity and compatibility with the existing UPS before ordering.",
  "bpe-ups":
    "Explore the BPE online UPS listing. Review the published capacity and technical details, then confirm the model and backup configuration for your site.",
  inverters:
    "Explore the inverter listing and discuss your essential loads. Confirm the suitable rating, battery pairing and installation requirements by phone.",
  "three-phase-online-ups-systems":
    "Explore three-phase online UPS equipment for larger power requirements. Discuss the input/output phase arrangement, connected load and required runtime.",
};
export function itemTitle(p: CatalogueProduct) {
  const base = p.name + (p.variant ? " — " + p.variant : "");
  const identical = catalogueProducts.filter(
    (a) => a.name + (a.variant ? " — " + a.variant : "") === base,
  );
  return identical.length > 1
    ? `${base} · ${catalogueCategories.find((c) => c.slug === p.categorySlug)?.name} ${p.sourceIndex}`
    : base;
}
export function itemDescription(p: CatalogueProduct) {
  const facts = [p.brand, p.capacity, p.model].filter(Boolean).join(", ");
  return `Explore ${p.name}${facts ? " (" + facts + ")" : ""} from Gelsons Power Solutions in Ahmedabad. Review listed specifications and call for current pricing and availability.`;
}
export function safeJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
export function catalogueBreadcrumb(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: i.url,
    })),
  };
}
export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  variant: string;
  family: string;
  categorySlug: string;
  brand: string;
  capacity: string;
  model: string;
  kind: string;
  image: string;
  price: CatalogueProduct["price"];
};
export function productCards(items: CatalogueProduct[]): ProductCardData[] {
  return items.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    variant: p.variant,
    family: p.family,
    categorySlug: p.categorySlug,
    brand: p.brand,
    capacity: p.capacity,
    model: p.model,
    kind: p.kind,
    image: p.images[0]?.src || "",
    price: p.price,
  }));
}
