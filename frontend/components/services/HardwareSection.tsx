import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function HardwareSection({ locale }: { locale: Locale }) {
  return (
    <section className="pillar" id="hardware" data-nav="light">
      <div className="pillar-inner">
        <div className="pillar-left reveal d1 hidden" data-nav="dark">
          <img
            className="pillar-left-img"
            src="/assets/images/pillar-hardware-infrastructure.jpg"
            alt="Illustration of a nationwide 5G network of towers and infrastructure connecting a smart city, representing OVEEQ's hardware and infrastructure services"
            loading="lazy"
          />{" "}
          <div className="pillar-left-overlay" />
          <div className="pillar-left-content">
            <h2 className="pillar-title">
              The physical foundation of <span className="accent">performance.</span>
            </h2>
            <p className="pillar-desc">
              The right hardware is the foundation your entire operation runs on. We source, specify, and supply
              infrastructure built to perform under real-world conditions, not just benchmarks.
            </p>{" "}
            <Link href={`/${locale}/contact`} className="pillar-cta">
              <span>Get a Quote</span>
              <div className="pillar-cta-arrow" />
            </Link>
          </div>
        </div>
        <div className="service-list reveal d1 hidden">
          <div className="service-item" id="svc-servers-storage">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M216,152v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H208A8,8,0,0,1,216,152ZM208,48H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V56A8,8,0,0,0,208,48Z"
                  opacity="0.2"
                />
                <path d="M208,136H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,64H48V152H208v48Zm0-160H48A16,16,0,0,0,32,56v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm0,64H48V56H208v48ZM192,80a12,12,0,1,1-12-12A12,12,0,0,1,192,80Zm0,96a12,12,0,1,1-12-12A12,12,0,0,1,192,176Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Servers &amp; Storage</div>
              <p className="si-desc">
                Rack servers, tower servers, blade systems, NAS and SAN storage arrays, specified to your workload and
                growth trajectory.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-networking">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M238.2,87.69l-104,125.43a8,8,0,0,1-12.3,0L17.8,87.69a7.79,7.79,0,0,1,1.31-11.21,180.75,180.75,0,0,1,217.78,0A7.79,7.79,0,0,1,238.2,87.69Z"
                  opacity="0.2"
                />
                <path d="M247.89,80.91a15.93,15.93,0,0,0-6.17-10.81A186.67,186.67,0,0,0,128,32,186.67,186.67,0,0,0,14.28,70.1,15.93,15.93,0,0,0,8.11,80.91,15.65,15.65,0,0,0,11.65,92.8l104,125.43A15.93,15.93,0,0,0,128,224h0a15.93,15.93,0,0,0,12.31-5.77l104-125.43A15.65,15.65,0,0,0,247.89,80.91ZM128,208,24.09,82.74A170.76,170.76,0,0,1,128,48,170.76,170.76,0,0,1,231.91,82.74Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Networking Equipment</div>
              <p className="si-desc">
                Managed switches, routers, wireless access points, and SD-WAN solutions for offices, campuses, and
                multi-site organisations.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-security-appliances">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z"
                  opacity="0.2"
                />
                <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Security Appliances</div>
              <p className="si-desc">
                Next-generation firewalls, unified threat management devices, intrusion detection systems, and
                hardware-based endpoint protection.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-communication">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M160,128a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z" opacity="0.2" />
                <path d="M128,88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152Zm73.71,7.14a80,80,0,0,1-14.08,22.2,8,8,0,0,1-11.92-10.67,63.95,63.95,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67,80.08,80.08,0,0,1,14.08,84.47ZM69,103.09a64,64,0,0,0,11.26,67.58,8,8,0,0,1-11.92,10.67,79.93,79.93,0,0,1,0-106.67A8,8,0,1,1,80.29,85.34,63.77,63.77,0,0,0,69,103.09ZM248,128a119.58,119.58,0,0,1-34.29,84,8,8,0,1,1-11.42-11.2,103.9,103.9,0,0,0,0-145.56A8,8,0,1,1,213.71,44,119.58,119.58,0,0,1,248,128ZM53.71,200.78A8,8,0,1,1,42.29,212a119.87,119.87,0,0,1,0-168,8,8,0,1,1,11.42,11.2,103.9,103.9,0,0,0,0,145.56Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Communication Systems</div>
              <p className="si-desc">
                IP telephony, unified communications platforms, video conferencing infrastructure, and intercom systems.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-workstations">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M216,72V176H40V72A16,16,0,0,1,56,56H200A16,16,0,0,1,216,72Z" opacity="0.2" />
                <path d="M232,168h-8V72a24,24,0,0,0-24-24H56A24,24,0,0,0,32,72v96H24a8,8,0,0,0-8,8v16a24,24,0,0,0,24,24H216a24,24,0,0,0,24-24V176A8,8,0,0,0,232,168ZM48,72a8,8,0,0,1,8-8H200a8,8,0,0,1,8,8v96H48ZM224,192a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8v-8H224ZM152,88a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,88Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Workstations &amp; End-User Devices</div>
              <p className="si-desc">
                Business-grade desktops, laptops, thin clients, and peripherals, specified for each role in your
                organisation.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-power-dc">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M216,80c0,26.51-39.4,48-88,48S40,106.51,40,80s39.4-48,88-48S216,53.49,216,80Z" opacity="0.2" />
                <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Power &amp; Data Centre Infrastructure</div>
              <p className="si-desc">
                UPS systems, PDUs, precision cooling, structured cabling, and rack enclosures, ensuring continuous
                uptime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
