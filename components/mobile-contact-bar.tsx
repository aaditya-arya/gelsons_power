import { Phone } from "lucide-react";
import { phone } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Quick contact">
      <a className="mobile-contact-call" href={phone.href} aria-label={`Call Gelsons Power at ${phone.display}`}>
        <Phone size={19} aria-hidden="true" /><span>Call Gelsons</span>
      </a>
      <WhatsAppLink label="WhatsApp" greeting />
    </nav>
  );
}
