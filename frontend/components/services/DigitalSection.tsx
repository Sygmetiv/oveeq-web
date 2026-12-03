import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function DigitalSection({ locale }: { locale: Locale }) {
  return (
    <section className="pillar" id="digital" data-nav="light">
      <div className="pillar-inner">
        <div className="pillar-left reveal d1 hidden" data-nav="dark">
          <img
            className="pillar-left-img"
            src="/assets/images/pillar-digital-solutions.jpg"
            alt="A hand holding a phone with a glowing holographic message icon above a laptop, representing OVEEQ's digital solutions and connected platforms"
            loading="lazy"
          />{" "}
          <div className="pillar-left-overlay" />
          <div className="pillar-left-content">
            <h2 className="pillar-title">
              The intelligent layer that makes you <span className="accent">faster.</span>
            </h2>
            <p className="pillar-desc">
              Software, platforms, and cloud services that turn your infrastructure into a competitive advantage, chosen
              for how well they fit your business.
            </p>{" "}
            <Link href={`/${locale}/contact`} className="pillar-cta">
              <span>Explore Options</span>
              <div className="pillar-cta-arrow" />
            </Link>
          </div>
        </div>
        <div className="service-list reveal d1 hidden">
          <div className="service-item" id="svc-cloud-services">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z"
                  opacity="0.2"
                />
                <path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Cloud Services</div>
              <p className="si-desc">
                Cloud platform procurement, licensing, and architecture design across public and hybrid environments,
                managed with confidence.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-cyber-software">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M208,88H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V96A8,8,0,0,0,208,88Zm-80,72a20,20,0,1,1,20-20A20,20,0,0,1,128,160Z"
                  opacity="0.2"
                />
                <path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-80-96a28,28,0,0,0-8,54.83V184a8,8,0,0,0,16,0V166.83A28,28,0,0,0,128,112Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,128,152Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Cybersecurity Software</div>
              <p className="si-desc">
                Endpoint protection, email security, identity management, data loss prevention, and SIEM platforms,
                managed as a cohesive stack.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-collaboration">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z"
                  opacity="0.2"
                />
                <path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Collaboration Platforms</div>
              <p className="si-desc">
                Unified communication tools, productivity suites, and digital workplace solutions, configured for how
                your teams work.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-data-analytics">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M208,40V208H152V40Z" opacity="0.2" />
                <path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Data Analytics &amp; AI Platforms</div>
              <p className="si-desc">
                Business intelligence tools and AI-powered analytics that turn your operational data into decisions.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-system-integration">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M204,168a28,28,0,0,0,12-2.69V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V165.31a28,28,0,1,1,0-50.62V72a8,8,0,0,1,8-8h46.69a28,28,0,1,1,50.61,0H208a8,8,0,0,1,8,8v42.69A28,28,0,1,0,204,168Z"
                  opacity="0.2"
                />
                <path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.15,36.15,0,0,0-11.36-26.25,36,36,0,0,0-60.55,23.63,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,36.56,36.56,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">System Integration</div>
              <p className="si-desc">
                ERP integrations, API development, middleware configuration, and legacy system bridging, connecting your
                platforms as one system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
