import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function ProfessionalSection({ locale }: { locale: Locale }) {
  return (
    <section className="pillar pillar-navy" id="professional" data-nav="dark">
      <div className="pillar-inner">
        <div className="pillar-left reveal d1 hidden" data-nav="dark">
          <img
            className="pillar-left-img"
            src="/assets/images/pillar-professional-services-v2.jpg"
            alt="Two OVEEQ professionals reviewing a laptop together in a data centre aisle, representing our hands-on professional services engagements"
            loading="lazy"
          />{" "}
          <div className="pillar-left-overlay" />
          <div className="pillar-left-content">
            <h2 className="pillar-title">
              Expertise delivered.
              <br />
              <span style={{ color: "var(--purple)" }}>End to end.</span>
            </h2>
            <p className="pillar-desc">
              Technology alone is never enough. It has to be deployed correctly, secured properly, and supported
              consistently. Our professional services team brings the knowledge and discipline to make that happen.
            </p>{" "}
            <Link href={`/${locale}/contact`} className="pillar-cta">
              <span>Speak to Our Team</span>
              <div className="pillar-cta-arrow" />
            </Link>
          </div>
        </div>
        <div className="service-list reveal d1 hidden">
          <div className="service-item" id="svc-it-deployment">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path d="M232,120v72a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V120Z" opacity="0.2" />
                <path d="M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM32,80H224v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32ZM224,192H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">IT Infrastructure Deployment</div>
              <p className="si-desc">
                End-to-end deployment of servers, networks, storage, and communication systems, executed with minimal
                disruption.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-cyber-consulting">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z"
                  opacity="0.2"
                />
                <path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Cybersecurity Consulting &amp; NCA Compliance</div>
              <p className="si-desc">
                Vulnerability assessments, security architecture reviews, risk analysis, and policy development, aligned
                with National Cybersecurity Authority requirements.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-cloud-migration">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z"
                  opacity="0.2"
                />
                <path d="M178.34,165.66,160,147.31V208a8,8,0,0,1-16,0V147.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32ZM160,40A88.08,88.08,0,0,0,81.29,88.68,64,64,0,1,0,72,216h40a8,8,0,0,0,0-16H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.12A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,100.8,66,8,8,0,0,0,3.2,15.34,7.9,7.9,0,0,0,3.2-.68A88,88,0,0,0,160,40Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Cloud Migration</div>
              <p className="si-desc">
                Assessment, planning, and execution of cloud migrations to public, private, or hybrid environments with
                zero tolerance for data loss.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-managed-it">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M80,144v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V128H64A16,16,0,0,1,80,144Zm112-16a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16h32V128Z"
                  opacity="0.2"
                />
                <path d="M201.89,54.66A104.08,104.08,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Managed IT Support</div>
              <p className="si-desc">
                Proactive monitoring, helpdesk support, patch management, and regular health checks: a dependable
                extension of your team.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-disaster-recovery">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M195.88,195.88l-39.6-39.6a40,40,0,0,0,0-56.56l39.6-39.6A96,96,0,0,1,195.88,195.88ZM60.12,60.12a96,96,0,0,0,0,135.76l39.6-39.6a40,40,0,0,1,0-56.56Z"
                  opacity="0.2"
                />
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm39.1,131.79a47.84,47.84,0,0,0,0-55.58l28.5-28.49a87.83,87.83,0,0,1,0,112.56ZM96,128a32,32,0,1,1,32,32A32,32,0,0,1,96,128Zm88.28-67.6L155.79,88.9a47.84,47.84,0,0,0-55.58,0L71.72,60.4a87.83,87.83,0,0,1,112.56,0ZM60.4,71.72l28.5,28.49a47.84,47.84,0,0,0,0,55.58L60.4,184.28a87.83,87.83,0,0,1,0-112.56ZM71.72,195.6l28.49-28.5a47.84,47.84,0,0,0,55.58,0l28.49,28.5a87.83,87.83,0,0,1-112.56,0Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Disaster Recovery &amp; Business Continuity</div>
              <p className="si-desc">
                Backup strategy design, recovery testing, and business continuity planning built around your actual RTO
                and RPO requirements.
              </p>
            </div>
          </div>
          <div className="service-item" id="svc-security-ops">
            <div className="si-icon">
              <svg viewBox="0 0 256 256" fill="currentColor">
                <path
                  d="M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"
                  opacity="0.2"
                />
                <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
              </svg>
            </div>
            <div>
              <div className="si-name">Security Operations</div>
              <p className="si-desc">
                Threat monitoring, incident response, SIEM configuration, and SOC-as-a-service, watching over your
                environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
