import Link from "next/link";
import Wordmark from "@/components/ui/Wordmark";
import { brand, whatsappUrl } from "@/lib/config";
export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <Link href="/">
          <Wordmark variant="footer" />
        </Link>
        <h2>
          Until we welcome
          <br />
          <em>you home.</em>
        </h2>
        <div className="footer-links">
          <Link href="/#homes">Our Homes</Link>
          <Link href="/#about">Our Story</Link>
          <Link href="/#contact">Get in touch</Link>
          {brand.instagram && (
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer">
              Instagram &#8599;
            </a>
          )}
          {brand.whatsapp && (
            <a href={whatsappUrl("a stay")}>WhatsApp &#8599;</a>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} House of Sukoon · Lucknow, with love.
        </span>
        <span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </span>
        <span>A LITTLE CLOSER TO HOME.</span>
      </div>
    </footer>
  );
}
