import Link from "next/link";
import type { Locale } from "@/lib/i18n";

/**
 * The original site has two footers: the full one (home, services) and a compact
 * one (about, partners, contact). Both are kept exactly, including their links.
 */
export default function Footer({ locale, variant }: { locale: Locale; variant: "full" | "compact" }) {
  if (variant === "compact") {
    return (
      <footer data-nav="dark">
        <div>
          <div className="f-logo">
            <img src="/assets/logos/brandmark-reverse.png" alt="OVEEQ" />
          </div>
          <div className="f-tag">Powering Saudi ambition through world-class technology.</div>
        </div>
        <ul className="f-links">
          <li>
            <Link href={`/${locale}/services`}>Services</Link>
          </li>
          <li>
            <Link href={`/${locale}/about`}>About</Link>
          </li>
          <li>
            <Link href={`/${locale}/partners`}>Technology</Link>
          </li>
          <li>
            <Link href={`/${locale}/contact`}>Contact</Link>
          </li>
        </ul>
        <div className="f-copy">© 2026 OVEEQ Technologies. All rights reserved.</div>
      </footer>
    );
  }
  return (
    <footer data-nav="dark">
      <div className="footer-orb" />
      <div className="footer-inner">
        <div>
          <div className="f-logo">
            <img src="/assets/logos/brandmark-reverse.png" alt="OVEEQ" />
          </div>
          <p className="f-tag">
            Powering Saudi ambition through world-class technology. Vendor-independent, deeply capable, and genuinely on
            your side.
          </p>
          <div className="f-social">
            <a
              href="https://www.linkedin.com/company/oveeq"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OVEEQ on LinkedIn"
            >
              <svg viewBox="0 0 24 24">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.37 4.25 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </a>{" "}
            <a
              href="https://www.instagram.com/oveeq"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OVEEQ on Instagram"
            >
              <svg className="ig-icon" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5.5" />
                <circle cx="12" cy="12" r="4.3" />
                <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <div className="f-heading">Explore</div>
          <ul className="f-links">
            <li>
              <Link href={`/${locale}/services`}>Services</Link>
            </li>
            <li>
              <Link href={`/${locale}/about`}>About</Link>
            </li>
            <li>
              <Link href={`/${locale}/partners`}>Technology</Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`}>Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="f-heading">Get in Touch</div>
          <ul className="f-contact">
            <li>
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z" />
              </svg>
              <a href="tel:+966533316156">+966 53 331 6156</a>
            </li>
            <li>
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
              </svg>
              <a href="mailto:hello@oveeq.com">hello@oveeq.com</a>
            </li>
            <li>
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,120a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z" />
              </svg>
              <span>
                Office 1, Building No. 7450, Adam Ibn Rabiah Street,
                <br />
                Al Malaz District, Riyadh, Kingdom of Saudi Arabia
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="f-copy">© 2026 OVEEQ Technologies. All rights reserved.</div>
        <div className="f-bottom-tag">
          <span className="f-bottom-dot" /> Vendor-independent · Saudi-founded
        </div>
      </div>
    </footer>
  );
}
