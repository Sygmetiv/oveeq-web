import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

export default function ContactCtaSection({ locale }: { locale: Locale }) {
  return (
    <section className="contact-cta" id="contact" data-nav="dark">
      <div className="cta-bg">
        <img
          src="/assets/images/data-centre-solutions.jpg"
          alt="Two engineers in hard hats and high-visibility vests walking along an aisle of server racks in a data centre"
          loading="lazy"
        />
      </div>
      <div className="cta-bg-overlay" />
      <div className="dot-grid" />
      <div className="cta-orb1" />
      <div className="cta-orb2" />
      <div className="cta-ring cr1" />
      <div className="cta-ring cr2" />
      <div className="cta-ring cr3" />
      <div className="cta-grid">
        <div className="cta-inner">
          <div className="cta-label reveal hidden">Get In Touch</div>
          <h2 className="cta-title reveal d1 hidden">
            Ready to build
            <br />
            something <span className="accent">exceptional?</span>
          </h2>
          <p className="cta-sub reveal d2 hidden">
            Tell us about your business, your challenges, and where you want to go. No pressure. No generic pitch. Just
            honest counsel from a team that genuinely cares.
          </p>
          <div className="cta-actions reveal d3 hidden">
            <Link href={`/${locale}/contact`} className="btn-white">
              Start the Conversation
            </Link>{" "}
            <a href={CONTACT.phoneHref} className="btn-ghost-purple">
              <svg width="15" height="15" viewBox="0 0 256 256" fill="currentColor">
                <path d="M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z" />
              </svg>
              {CONTACT.phoneLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
