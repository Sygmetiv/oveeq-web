import ContactForm from "@/components/contact/ContactForm";
import { CONTACT } from "@/lib/site";

export default function ContactMainSection() {
  return (
    <section className="contact-main" data-nav="light">
      <div className="contact-grid">
        {/* FORM CARD */}
        <div className="form-card reveal hidden">
          <div className="form-card-glow" />
          <div className="form-card-inner">
            <div className="fc-tag">Send a Message</div>
            <h2 className="fc-title">
              Tell us about
              <br />
              <span className="accent">your project.</span>
            </h2>
            <p className="fc-sub">
              Share a few details below. A real person from our team follows up within one business day.
            </p>
            <ContactForm />
          </div>
        </div>
        {/* INFO COLUMN */}
        <div className="info-card reveal d1 hidden">
          <div>
            <div className="ic-tag">Contact Details</div>
            <h2 className="ic-title">
              Reach us
              <br />
              <span className="accent">directly.</span>
            </h2>
            <p className="ic-sub">
              Prefer to reach out directly? Our team is based in Riyadh and typically responds within the same business
              day.
            </p>
            <div className="contact-methods">
              <div className="cm-pill">
                <a className="cm-seg" href="tel:+966533316156" aria-label="Call OVEEQ Technologies">
                  <div className="cm-icon">
                    <svg viewBox="0 0 256 256" fill="currentColor">
                      <path
                        d="M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z"
                        opacity="0.2"
                      />
                      <path d="M144.27,45.93a8,8,0,0,1,9.8-5.66,86.22,86.22,0,0,1,61.66,61.66,8,8,0,0,1-5.66,9.8A8.23,8.23,0,0,1,208,112a8,8,0,0,1-7.73-5.94,70.35,70.35,0,0,0-50.33-50.33A8,8,0,0,1,144.27,45.93Zm-2.33,41.8c13.79,3.68,22.65,12.54,26.33,26.33A8,8,0,0,0,176,120a8.23,8.23,0,0,0,2.07-.27,8,8,0,0,0,5.66-9.8c-5.12-19.16-18.5-32.54-37.66-37.66a8,8,0,1,0-4.13,15.46Zm81.94,95.35A56.26,56.26,0,0,1,168,232C88.6,232,24,167.4,24,88A56.26,56.26,0,0,1,72.92,32.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,109.39,104c-.18.27-.37.52-.57.77L88,129.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,223.88,183.08Zm-15.88-2s-.07,0-.11,0h0l-47-21.05-24.35,20.71a8.44,8.44,0,0,1-.74.56,16,16,0,0,1-15.75,1.14c-18.73-9.05-37.4-27.58-46.46-46.11a16,16,0,0,1,1-15.7,6.13,6.13,0,0,1,.57-.77L96,95.15l-21-47a.61.61,0,0,1,0-.12A40.2,40.2,0,0,0,40,88,128.14,128.14,0,0,0,168,216,40.21,40.21,0,0,0,208,181.07Z" />
                    </svg>
                  </div>
                  <div className="cm-label">Phone</div>
                  <div className="cm-value">+966 53 331 6156</div>
                </a>{" "}
                <div className="cm-divider" />{" "}
                <a className="cm-seg" href="mailto:hello@oveeq.com" aria-label="Email OVEEQ Technologies">
                  <div className="cm-icon">
                    <svg viewBox="0 0 256 256" fill="currentColor">
                      <path d="M224,56l-96,88L32,56Z" opacity="0.2" />
                      <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
                    </svg>
                  </div>
                  <div className="cm-label">Email</div>
                  <div className="cm-value">hello@oveeq.com</div>
                </a>{" "}
                <div className="cm-divider" />{" "}
                <a
                  className="cm-seg"
                  href="https://www.google.com/maps/search/?api=1&query=Adam+Ibn+Rabiah+Street%2C+Al+Malaz%2C+Riyadh%2C+Saudi+Arabia"
                  target="_blank"
                  rel="noopener"
                  aria-label="Open OVEEQ Technologies office location in Google Maps"
                >
                  <div className="cm-icon">
                    <svg className="cm-icon-pin" viewBox="0 0 256 256" fill="currentColor">
                      <path
                        d="M128,24a80,80,0,0,0-80,80c0,72,80,128,80,128s80-56,80-128A80,80,0,0,0,128,24Zm0,112a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z"
                        opacity="0.2"
                      />
                      <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
                    </svg>
                  </div>
                  <div className="cm-label">Location</div>
                  <div className="cm-value">Al Malaz District</div>
                  <div className="cm-note">Riyadh, Saudi Arabia</div>
                </a>
              </div>
            </div>
            <div className="social-row" style={{ marginTop: "16px" }}>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener"
                className="social-pill whatsapp"
                aria-label="Chat on WhatsApp"
              >
                <svg viewBox="0 0 32 32" fill="currentColor">
                  <path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.23.62 4.32 1.68 6.11L4 29l8.06-1.63a12.9 12.9 0 0 0 3.96.62c6.62 0 12.02-5.4 12.02-12.02C28.04 8.4 22.64 3 16.02 3Zm7.02 17.02c-.3.83-1.72 1.6-2.38 1.68-.6.08-1.36.11-2.2-.14a19.9 19.9 0 0 1-2-.74c-3.53-1.53-5.83-5.1-6.01-5.34-.18-.24-1.44-1.92-1.44-3.66 0-1.74.91-2.6 1.24-2.96.32-.35.7-.44.94-.44.24 0 .47 0 .68.01.22.01.51-.08.8.61.3.71 1.02 2.46 1.11 2.64.09.18.15.4.03.64-.12.24-.18.4-.36.61-.18.21-.38.47-.54.63-.18.18-.37.37-.16.73.21.35.93 1.53 2 2.48 1.37 1.22 2.53 1.6 2.88 1.78.35.18.56.15.77-.09.21-.24.9-1.05 1.14-1.41.24-.35.47-.29.79-.18.32.12 2.06.97 2.41 1.15.35.18.59.26.68.41.09.15.09.85-.21 1.68Z" />
                </svg>
                <span>WhatsApp</span>
              </a>{" "}
              <a
                href="https://www.linkedin.com/company/oveeqtechnologies/"
                target="_blank"
                rel="noopener"
                className="social-pill linkedin"
                aria-label="OVEEQ on LinkedIn"
              >
                <svg viewBox="0 0 32 32" fill="currentColor">
                  <path d="M8.34 12.14H4.1V27h4.24V12.14ZM6.22 5a2.46 2.46 0 1 0 0 4.92 2.46 2.46 0 0 0 0-4.92ZM27 18.86c0-4.4-2.35-6.45-5.48-6.45-2.53 0-3.66 1.39-4.29 2.36v-2.03h-4.24c.06 1.2 0 15 0 15h4.24v-8.38c0-.45.03-.9.16-1.22.35-.9 1.16-1.83 2.52-1.83 1.78 0 2.49 1.35 2.49 3.34V27H27v-8.14Z" />
                </svg>
                <span>LinkedIn</span>
              </a>{" "}
              <a
                href="https://www.instagram.com/oveeq.technologies?igsh=MTRoeHFsM3ZneWZodA%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener"
                className="social-pill instagram"
                aria-label="OVEEQ on Instagram"
              >
                <svg viewBox="0 0 32 32" fill="currentColor">
                  <path d="M16 4.9c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C12.42 4.91 12.8 4.9 16 4.9Zm0-2.16c-3.26 0-3.67.01-4.95.07-1.27.06-2.15.27-2.91.57a5.9 5.9 0 0 0-2.13 1.39A5.9 5.9 0 0 0 4.62 7.9c-.3.76-.51 1.64-.57 2.91-.06 1.28-.07 1.69-.07 4.95s.01 3.67.07 4.95c.06 1.27.27 2.15.57 2.91a5.9 5.9 0 0 0 1.39 2.13c.68.68 1.35 1.09 2.13 1.39.76.3 1.64.51 2.91.57 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.27 2.91-.57a5.9 5.9 0 0 0 2.13-1.39 5.9 5.9 0 0 0 1.39-2.13c.3-.76.51-1.64.57-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.27-2.15-.57-2.91a5.9 5.9 0 0 0-1.39-2.13 5.9 5.9 0 0 0-2.13-1.39c-.76-.3-1.64-.51-2.91-.57C19.67 2.75 19.26 2.74 16 2.74Zm0 7.03A6.23 6.23 0 1 0 16 22a6.23 6.23 0 0 0 0-12.23Zm0 10.27a4.04 4.04 0 1 1 0-8.08 4.04 4.04 0 0 1 0 8.08Zm7.93-10.52a1.46 1.46 0 1 1-2.92 0 1.46 1.46 0 0 1 2.92 0Z" />
                </svg>
                <span>Instagram</span>
              </a>{" "}
              <a
                href="https://www.facebook.com/share/1dJZ4RvrvR/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener"
                className="social-pill facebook"
                aria-label="OVEEQ on Facebook"
              >
                <svg viewBox="0 0 32 32" fill="currentColor">
                  <path d="M28 16a12 12 0 1 0-13.88 11.86v-8.39h-3.04V16h3.04v-2.64c0-3 1.79-4.66 4.53-4.66 1.31 0 2.68.24 2.68.24v2.94h-1.51c-1.49 0-1.95.92-1.95 1.87V16h3.32l-.53 3.47h-2.79v8.39A12 12 0 0 0 28 16Z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
          <div className="next-steps">
            <p className="ns-intro">Here&apos;s what happens once you reach out:</p>
            <div className="ns-list">
              <div className="ns-item">
                <div className="ns-icon">
                  <svg viewBox="0 0 256 256" fill="currentColor">
                    <path d="M128,24A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Z" opacity="0.2" />
                    <path d="M128,72a8,8,0,0,0-8,8v44.69l-25.66,25.65a8,8,0,0,0,11.32,11.32l28-28A8,8,0,0,0,136,128V80A8,8,0,0,0,128,72Zm0-56A112,112,0,1,0,240,128,112.13,112.13,0,0,0,128,16Zm0,208a96,96,0,1,1,96-96A96.11,96.11,0,0,1,128,224Z" />
                  </svg>
                </div>
                <div className="ns-text">
                  <strong>We respond within one business day:</strong> no automated holding responses, a real person
                  from our team.
                </div>
              </div>
              <div className="ns-item">
                <div className="ns-icon">
                  <svg viewBox="0 0 256 256" fill="currentColor">
                    <path
                      d="M128,72c-53,0-96,32.24-96,72v48a24,24,0,0,0,24,24H72a24,24,0,0,0,24-24V152a24,24,0,0,0-24-24H56.81C61.38,99.65,90.32,88,128,88s66.62,11.65,71.19,40H184a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h16a24,24,0,0,0,24-24V144C224,104.24,181,72,128,72Z"
                      opacity="0.2"
                    />
                    <path d="M128,64c-53,0-96,32.24-96,72v48a24,24,0,0,0,24,24H72a24,24,0,0,0,24-24V152a24,24,0,0,0-24-24H56.81C61.38,99.65,90.32,88,128,88s66.62,11.65,71.19,40H184a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h16a24,24,0,0,0,24-24V144C224,104.24,181,64,128,64Zm-56,88v40a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H64A8,8,0,0,1,72,152Zm136,40a8,8,0,0,1-8,8H184a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8h16a8,8,0,0,1,8,8Z" />
                  </svg>
                </div>
                <div className="ns-text">
                  <strong>We listen first.</strong> No pitch until we understand your situation and what you actually
                  need.
                </div>
              </div>
              <div className="ns-item">
                <div className="ns-icon">
                  <svg viewBox="0 0 256 256" fill="currentColor">
                    <circle cx="128" cy="128" r="96" opacity="0.2" />
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-152a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64Zm0,112a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm0-80a32,32,0,1,0,32,32A32,32,0,0,0,128,96Z" />
                  </svg>
                </div>
                <div className="ns-text">
                  <strong>If we&apos;re not the right fit,</strong> we&apos;ll tell you honestly, with no wasted time on
                  either side.
                </div>
              </div>
              <div className="ns-item">
                <div className="ns-icon">
                  <svg viewBox="0 0 256 256" fill="currentColor">
                    <path
                      d="M208,80H184V56a56,56,0,0,0-112,0V80H48a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z"
                      opacity="0.2"
                    />
                    <path d="M208,72H184V56a56,56,0,0,0-112,0V72H48A16,16,0,0,0,32,88V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V88A16,16,0,0,0,208,72ZM96,56a32,32,0,0,1,64,0V72H96ZM208,208H48V88H208V208Zm-80-64a16,16,0,1,0,16,16A16,16,0,0,0,128,144Z" />
                  </svg>
                </div>
                <div className="ns-text">
                  <strong>Everything you share with us</strong> is treated with complete confidentiality.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
