import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function LandscapeSection({ locale }: { locale: Locale }) {
  return (
    <section className="landscape" id="landscape" data-nav="light">
      <div className="landscape-orb" />
      <div className="landscape-top">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">Our Technology Landscape</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            Platforms we know.
            <br />
            <span className="accent">Solutions we stand behind.</span>
          </h2>
        </div>
        <p className="s-body reveal d2 hidden">
          We are formalising relationships with vendors across these categories: the brands we are building our service
          capabilities around.
        </p>
      </div>
      <div className="approach-panel reveal hidden">
        <div className="approach-card">
          <div className="approach-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm40-24A16,16,0,1,1,64,80,16,16,0,0,1,80,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" />
            </svg>
          </div>
          <div className="approach-label">Our Approach</div>
          <p className="approach-text">
            We work across all major technology categories below, actively deepening our expertise and vendor
            relationships in each one as our practice grows.
          </p>
          <div className="approach-stats">
            <div>
              <div className="approach-stat-num">30+</div>
              <div className="approach-stat-lbl">Brands</div>
            </div>
            <div>
              <div className="approach-stat-num">3</div>
              <div className="approach-stat-lbl">Core Categories</div>
            </div>
            <div>
              <div className="approach-stat-num">0</div>
              <div className="approach-stat-lbl">Vendor Bias</div>
            </div>
          </div>
          <div className="approach-logos">
            <div className="approach-marquee">
              <div className="approach-marquee-track">
                <img
                  src="/assets/logos/partners/dell.svg"
                  alt="Dell Technologies"
                  width="22"
                  height="22"
                  loading="eager"
                />{" "}
                <img src="/assets/logos/partners/cisco.svg" alt="Cisco" width="42" height="22" loading="eager" />{" "}
                <img
                  src="/assets/logos/partners/microsoft.svg"
                  alt="Microsoft"
                  width="102"
                  height="22"
                  loading="eager"
                />{" "}
                <img src="/assets/logos/partners/vmware.svg" alt="VMware" width="137" height="22" loading="eager" />{" "}
                <img src="/assets/logos/partners/veeam.svg" alt="Veeam" width="122" height="22" loading="eager" />{" "}
                <img src="/assets/logos/partners/redhat.svg" alt="Red Hat" width="94" height="22" loading="eager" />{" "}
                <img src="/assets/logos/partners/adobe.svg" alt="Adobe" width="84" height="22" loading="eager" />{" "}
                <img
                  src="/assets/logos/partners/crowdstrike-red.png"
                  alt="CrowdStrike"
                  width="120"
                  height="22"
                  loading="eager"
                />{" "}
                <img src="/assets/logos/partners/sophos-v2.png" alt="Sophos" width="128" height="22" loading="eager" />{" "}
                <img
                  src="/assets/logos/partners/kaspersky.svg"
                  alt="Kaspersky"
                  width="116"
                  height="22"
                  loading="eager"
                />{" "}
                <img src="/assets/logos/partners/veritas.svg" alt="Veritas" width="117" height="22" loading="eager" />{" "}
                <img src="/assets/logos/partners/avaya.png" alt="Avaya" width="80" height="22" loading="eager" />{" "}
                <img
                  src="/assets/logos/partners/dell.svg"
                  alt=""
                  aria-hidden="true"
                  width="22"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/cisco.svg"
                  alt=""
                  aria-hidden="true"
                  width="42"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/microsoft.svg"
                  alt=""
                  aria-hidden="true"
                  width="102"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/vmware.svg"
                  alt=""
                  aria-hidden="true"
                  width="137"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/veeam.svg"
                  alt=""
                  aria-hidden="true"
                  width="122"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/redhat.svg"
                  alt=""
                  aria-hidden="true"
                  width="94"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/adobe.svg"
                  alt=""
                  aria-hidden="true"
                  width="84"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/crowdstrike-red.png"
                  alt=""
                  aria-hidden="true"
                  width="120"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/sophos-v2.png"
                  alt=""
                  aria-hidden="true"
                  width="128"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/kaspersky.svg"
                  alt=""
                  aria-hidden="true"
                  width="116"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/veritas.svg"
                  alt=""
                  aria-hidden="true"
                  width="117"
                  height="22"
                  loading="eager"
                />{" "}
                <img
                  src="/assets/logos/partners/avaya.png"
                  alt=""
                  aria-hidden="true"
                  width="80"
                  height="22"
                  loading="eager"
                />
              </div>
            </div>{" "}
            <span className="approach-logos-more">+30 more</span>
          </div>
        </div>
        <div className="approach-photo" data-nav="dark">
          <img
            src="/assets/images/partners-our-commitment.jpg"
            alt="Two business partners shaking hands with a digital global network overlay, representing OVEEQ's growing vendor relationships"
            loading="lazy"
          />{" "}
          <div className="approach-photo-overlay" />
          <div className="approach-photo-content">
            <div className="approach-label approach-label-w">Our Commitment</div>
            <p className="approach-photo-text">
              As vendor relationships are formally established, this page will be updated to reflect our certified
              status, giving clients a clear, accurate picture at all times.
            </p>
          </div>
        </div>
      </div>
      <div className="cat-group reveal hidden" id="cat-infrastructure">
        <div className="cat-title">Infrastructure &amp; Hardware</div>
        <div className="p-tags">
          <Link href={`/${locale}/technology/infrastructure/dell`} className="logo-tile">
            <img src="/assets/logos/partners/dell.svg" alt="Dell Technologies" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/cisco`} className="logo-tile">
            <img src="/assets/logos/partners/cisco.svg" alt="Cisco" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/hpe-aruba`} className="logo-tile">
            <img src="/assets/logos/partners/aruba.png" alt="HPE / Aruba" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/synology`} className="logo-tile">
            <img src="/assets/logos/partners/synology.svg" alt="Synology" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/exagrid`} className="logo-tile">
            <img src="/assets/logos/partners/exagrid.png" alt="ExaGrid" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/kemp`} className="logo-tile">
            <img src="/assets/logos/partners/kemp.png" alt="KEMP Technologies" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/radware`} className="logo-tile">
            <img src="/assets/logos/partners/radware.png" alt="Radware" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/infrastructure/f5`} className="logo-tile logo-tile-combo">
            <img src="/assets/logos/partners/f5.svg" alt="F5 Networks" loading="lazy" />
            <span className="logo-caption">F5</span>
          </Link>
          <Link href={`/${locale}/technology/infrastructure/schneider-electric`} className="logo-tile logo-tile-combo">
            <img src="/assets/logos/partners/schneiderelectric.svg" alt="APC / Schneider Electric" loading="lazy" />
            <span className="logo-caption">Schneider Electric</span>
          </Link>
          <Link href={`/${locale}/technology/infrastructure/panduit`} className="logo-tile">
            <img src="/assets/logos/partners/panduit.png" alt="Panduit" loading="lazy" />
          </Link>
        </div>
      </div>
      <div className="cat-group reveal d1 hidden" id="cat-cybersecurity">
        <div className="cat-title">Cybersecurity</div>
        <div className="p-tags">
          <Link href={`/${locale}/technology/cybersecurity/palo-alto-networks`} className="logo-tile logo-tile-combo">
            <img src="/assets/logos/partners/paloaltonetworks.svg" alt="Palo Alto Networks" loading="lazy" />
            <span className="logo-caption">Palo Alto Networks</span>
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/crowdstrike`} className="logo-tile">
            <img src="/assets/logos/partners/crowdstrike-red.png" alt="CrowdStrike" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/fortinet`} className="logo-tile logo-tile-combo">
            <img src="/assets/logos/partners/fortinet.svg" alt="Fortinet" loading="lazy" />
            <span className="logo-caption">Fortinet</span>
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/sophos`} className="logo-tile">
            <img src="/assets/logos/partners/sophos-v2.png" alt="Sophos" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/kaspersky`} className="logo-tile">
            <img src="/assets/logos/partners/kaspersky.svg" alt="Kaspersky" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/trend-micro`} className="logo-tile logo-tile-combo">
            <img src="/assets/logos/partners/trendmicro.svg" alt="Trend Micro" loading="lazy" />
            <span className="logo-caption">Trend Micro</span>
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/beyondtrust`} className="logo-tile">
            <img src="/assets/logos/partners/beyondtrust-v2.png" alt="BeyondTrust" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/barracuda`} className="logo-tile">
            <img src="/assets/logos/partners/barracuda-v2.png" alt="Barracuda" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/linkshadow`} className="logo-tile">
            <img src="/assets/logos/partners/linkshadow-v2.png" alt="LinkShadow" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/cybersecurity/gfi-software`} className="logo-tile">
            <img src="/assets/logos/partners/gfisoftware-v2.png" alt="GFI Software" loading="lazy" />
          </Link>
        </div>
      </div>
      <div className="cat-group reveal d2 hidden" id="cat-software">
        <div className="cat-title">Software &amp; Platforms</div>
        <div className="p-tags">
          <Link href={`/${locale}/technology/software/microsoft`} className="logo-tile">
            <img src="/assets/logos/partners/microsoft.svg" alt="Microsoft" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/vmware`} className="logo-tile">
            <img src="/assets/logos/partners/vmware.svg" alt="VMware / Broadcom" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/veeam`} className="logo-tile">
            <img src="/assets/logos/partners/veeam.svg" alt="Veeam" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/red-hat`} className="logo-tile">
            <img src="/assets/logos/partners/redhat.svg" alt="Red Hat" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/adobe`} className="logo-tile">
            <img src="/assets/logos/partners/adobe.svg" alt="Adobe" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/acronis`} className="logo-tile">
            <img src="/assets/logos/partners/acronis.png" alt="Acronis" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/avaya`} className="logo-tile">
            <img src="/assets/logos/partners/avaya.png" alt="Avaya" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/ribbon`} className="logo-tile">
            <img src="/assets/logos/partners/ribbon.png" alt="Ribbon Communications" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/veritas`} className="logo-tile">
            <img src="/assets/logos/partners/veritas.svg" alt="Veritas" loading="lazy" />
          </Link>
          <Link href={`/${locale}/technology/software/logitech`} className="logo-tile">
            <img src="/assets/logos/partners/logitech.svg" alt="Logitech" loading="lazy" />
          </Link>
        </div>
      </div>
    </section>
  );
}
