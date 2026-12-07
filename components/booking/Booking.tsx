import Link from "next/link";
import type { Property } from "@/data/properties";
import { brand, whatsappUrl } from "@/lib/config";
import { ArrowUpRight } from "lucide-react";
export default function Booking({
  property: p,
  sticky = false,
}: {
  property: Property;
  sticky?: boolean;
}) {
  if (p.status === "Coming Soon")
    return (
      <div className={sticky ? "booking-sticky" : "booking-notice"}>
        <span className="eyebrow">COMING SOON</span>
        <p>
          {sticky
            ? "A little more Sukoon is on its way."
            : "This home is still in the making. Verified details, house rules and booking options will be published when it is ready."}
        </p>
        <Link href="/#contact" className="text-link">
          Ask us about this home <ArrowUpRight size={16} />
        </Link>
      </div>
    );
  return (
    <div className={sticky ? "booking-sticky" : "booking-actions"}>
      {p.airbnbUrl && (
        <a
          className="button dark"
          href={p.airbnbUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check availability on Airbnb <ArrowUpRight size={17} />
        </a>
      )}
      {(p.whatsapp || brand.whatsapp) && (
        <a
          className="button outline"
          href={
            p.whatsapp
              ? `https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I would like to enquire about ${p.name}.`)}`
              : whatsappUrl(p.name)
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire on WhatsApp <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}
