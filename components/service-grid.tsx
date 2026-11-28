import Link from "next/link";
import { BatteryCharging, CalendarCheck, Phone, Settings2, Wrench, Zap } from "lucide-react";
import { services, phone } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

const icons = [Settings2, Wrench, CalendarCheck, BatteryCharging, Zap];
export function ServiceGrid({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="service-offer-grid">
      {services.map((service, i) => {
        const Icon = icons[i];
        return (
          <Link prefetch={false} className="service-offer service-offer-link" href={service.href} key={service.id} id={service.id}>
            <span className="service-offer-icon"><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></span>
            <Heading>{service.title}</Heading>
            <p>{service.text}</p>
            <span className="service-card-action">View {service.id === "battery-replacement" ? "battery options" : "service details"}</span>
          </Link>
        );
      })}
      <aside className="service-offer service-offer-contact">
        <span className="eyebrow">NOT SURE WHERE TO START?</span>
        <Heading>Tell us what needs attention.</Heading>
        <p>You don’t need all the technical details to get in touch. Describe the problem, or send us a photo on WhatsApp.</p>
        <a href={phone.href} className="button dark"><Phone size={17} /> {phone.display}</a>
        <WhatsAppLink label="Say hi on WhatsApp" greeting />
      </aside>
    </div>
  );
}
