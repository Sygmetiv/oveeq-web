import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function ServicesSection({ locale }: { locale: Locale }) {
  return (
    <section className="services" id="services" data-nav="light">
      <div className="svc-top">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">What We Do</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            Three pillars.
            <br />
            <span className="accent">One standard.</span>
          </h2>
        </div>
        <p className="s-body reveal d2 hidden">
          Three areas of deep expertise, one uncompromising commitment to performance.
        </p>
      </div>
      <div className="svc-photo-strip reveal hidden">
        <div className="svc-photo">
          <img
            src="/assets/images/network-infrastructure.jpg"
            alt="Technician configuring structured cabling on an enterprise network rack"
            loading="lazy"
          />
          <div className="svc-photo-overlay" />
          <div className="svc-photo-label">Network Infrastructure</div>
        </div>
        <div className="svc-photo">
          <img
            src="/assets/images/it-security.jpg"
            alt="IT security professional typing on a laptop with a digital padlock overlay, representing cybersecurity protection"
            loading="lazy"
          />
          <div className="svc-photo-overlay" />
          <div className="svc-photo-label">IT Security</div>
        </div>
        <div className="svc-photo">
          <img
            src="/assets/images/data-centre-solutions.jpg"
            alt="Two engineers in hard hats and hi-vis vests reviewing a tablet in a data centre server aisle"
            loading="lazy"
          />
          <div className="svc-photo-overlay" />
          <div className="svc-photo-label">Data Centre Solutions</div>
        </div>
      </div>
      <div className="svc-grid">
        <div className="svc-card reveal hidden">
          <div className="svc-card-glow" />
          <div className="svc-card-blob" />
          <span className="svc-num">01</span>
          <div className="svc-icon-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M240,48V208a8,8,0,0,1-8,8H152a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h80A8,8,0,0,1,240,48Z"
                opacity="0.2"
              />
              <path d="M216,72a8,8,0,0,1-8,8H176a8,8,0,0,1,0-16h32A8,8,0,0,1,216,72Zm-8,24H176a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16Zm40-48V208a16,16,0,0,1-16,16H152a16,16,0,0,1-16-16V192H96v16h16a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H80V192H32A24,24,0,0,1,8,168V96A24,24,0,0,1,32,72H136V48a16,16,0,0,1,16-16h80A16,16,0,0,1,248,48ZM136,176V88H32a8,8,0,0,0-8,8v72a8,8,0,0,0,8,8Zm96,32V48H152V208h80Zm-40-40a12,12,0,1,0,12,12A12,12,0,0,0,192,168Z" />
            </svg>
          </div>
          <div className="svc-name">
            Hardware &amp;
            <br />
            Infrastructure
          </div>
          <p className="svc-desc">
            Networking equipment, servers and storage, and security appliances, sourced from the world&apos;s leading
            manufacturers.
          </p>
          <Link href={`/${locale}/services#hardware`} className="svc-link">
            Learn More <span className="svc-arrow" />
          </Link>
        </div>
        <div className="svc-card reveal d1 hidden">
          <div className="svc-card-glow" />
          <div className="svc-card-blob" />
          <span className="svc-num">02</span>
          <div className="svc-icon-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z"
                opacity="0.2"
              />
              <path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z" />
            </svg>
          </div>
          <div className="svc-name">
            Professional
            <br />
            Services
          </div>
          <p className="svc-desc">Cybersecurity consulting, cloud migration, and managed IT support, end to end.</p>
          <Link href={`/${locale}/services#professional`} className="svc-link">
            Learn More <span className="svc-arrow" />
          </Link>
        </div>
        <div className="svc-card reveal d2 hidden">
          <div className="svc-card-glow" />
          <div className="svc-card-blob" />
          <span className="svc-num">03</span>
          <div className="svc-icon-wrap">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M184,120v61.65a8,8,0,0,1-2.34,5.65l-34.35,34.35a8,8,0,0,1-13.57-4.53L128,176ZM136,72H74.35a8,8,0,0,0-5.65,2.34L34.35,108.69a8,8,0,0,0,4.53,13.57L80,128ZM40,216c37.65,0,50.69-19.69,54.56-28.18L68.18,161.44C59.69,165.31,40,178.35,40,216Z"
                opacity="0.2"
              />
              <path d="M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z" />
            </svg>
          </div>
          <div className="svc-name">
            Digital
            <br />
            Solutions
          </div>
          <p className="svc-desc">
            Cloud services, cybersecurity software, and AI-powered analytics: the intelligent layer that makes your
            business faster.
          </p>
          <Link href={`/${locale}/services#digital`} className="svc-link">
            Learn More <span className="svc-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
