import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function HeroSection({ locale }: { locale: Locale }) {
  return (
    <section className="hero" id="home" data-nav="dark">
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="hero-left">
        <div className="hero-eyebrow">OVEEQ Technologies · Riyadh, Saudi Arabia</div>
        <h1 className="hero-title">
          Enterprise Technology.
          <br />
          <span className="accent">Precisely Engineered</span>
          <br />
          for Saudi Arabia.
        </h1>
        <p className="hero-sub">
          Technology, infrastructure, and expertise, built for your business, not off the shelf.
        </p>
        <div className="hero-btns">
          <Link href={`/${locale}/contact`} className="btn-primary">
            Get in Touch &nbsp;→
          </Link>{" "}
          <Link href={`/${locale}/services`} className="btn-ghost">
            View Services
          </Link>
        </div>
        <div className="hero-stats">
          <div className="hstat">
            <div className="hstat-num">30+</div>
            <div className="hstat-label">
              Technology
              <br />
              Brands
            </div>
          </div>
          <div className="hstat">
            <div className="hstat-num">3</div>
            <div className="hstat-label">
              Deep
              <br />
              Expertise Areas
            </div>
          </div>
          <div className="hstat">
            <div className="hstat-num">100%</div>
            <div className="hstat-label">
              Vendor
              <br />
              Independent
            </div>
          </div>
        </div>
      </div>
      <div className="hero-right">
        <img
          className="hero-right-img"
          src="/assets/images/hero-tech-visual.jpg"
          alt="Human hand reaching toward a robotic hand with a glowing digital connection between them, representing OVEEQ's blend of human expertise and advanced technology"
          loading="lazy"
        />{" "}
        <div className="hero-right-overlay" />
        <div className="float-card fc1">
          <div className="fc-label">Security Status</div>
          <div className="fc-badge">
            <span className="fc-dot" /> All Systems Protected
          </div>
        </div>
        <div className="float-card fc2">
          <div className="fc-label">Compliance</div>
          <div className="fc-badge">
            <span className="fc-dot" /> NCA Aligned
          </div>
        </div>
        <div className="float-card fc3">
          <div className="fc-icon" style={{ background: "rgba(0,102,255,0.4)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path d="M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z" opacity="0.2" />
              <path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Zm37.66-93.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L144,148.69l42.34-42.35A8,8,0,0,1,197.66,106.34Z" />
            </svg>
          </div>
          <div className="fc-label">Cloud</div>
          <div className="fc-value" style={{ fontSize: "13px" }}>
            Migration Ready
          </div>
        </div>
        <div className="float-card fc4">
          <div className="fc-label">Coverage</div>
          <div className="fc-value grad">KSA</div>
          <div className="fc-tag">Saudi at Heart</div>
        </div>
      </div>
    </section>
  );
}
