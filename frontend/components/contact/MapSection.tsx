export default function MapSection() {
  return (
    <section className="map-section" data-nav="dark">
      <a
        className="map-full reveal hidden"
        href="https://www.google.com/maps/search/?api=1&query=Adam+Ibn+Rabiah+Street%2C+Al+Malaz%2C+Riyadh%2C+Saudi+Arabia"
        target="_blank"
        rel="noopener"
        aria-label="Open OVEEQ Technologies office location in Google Maps"
      >
        <img
          className="map-photo"
          src="/assets/images/map-riyadh-almalaz.jpg"
          alt="Map of Al Malaz district, Riyadh, showing the streets and landmarks around the OVEEQ Technologies office, with a pin marking Adam Ibn Rabiah Street"
          loading="lazy"
        />
      </a>{" "}
      <div className="map-overlay-card reveal hidden">
        <div className="map-tag">Find Us</div>
        <div className="map-title">
          Al Malaz District,
          <br />
          Riyadh.
        </div>
        <p className="map-sub">Building No. 7450, Adam Ibn Rabiah Street.</p>
        <div className="map-actions">
          <a
            className="map-pill-btn primary"
            href="https://www.google.com/maps/dir/?api=1&destination=Adam+Ibn+Rabiah+Street%2C+Al+Malaz%2C+Riyadh%2C+Saudi+Arabia"
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M221.6,133.63l-72-88a8,8,0,0,0-12.41,10.1L192.15,120H40a8,8,0,0,0,0,16H192.15l-54.96,64.27a8,8,0,1,0,12.41,10.1l72-88A8,8,0,0,0,221.6,133.63Z"
                transform="rotate(-45 128 128)"
              />
            </svg>
            Get Directions
          </a>{" "}
          <a
            className="map-pill-btn"
            href="https://www.google.com/maps/search/?api=1&query=Adam+Ibn+Rabiah+Street%2C+Al+Malaz%2C+Riyadh%2C+Saudi+Arabia"
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M228.24,49.51A8,8,0,0,0,222,44.14a95.34,95.34,0,0,0-79.7,25.71A96.14,96.14,0,0,0,88,52c-45.51.11-83.32,37.16-84.29,82.65a95.42,95.42,0,0,0,25.72,68.55A8,8,0,0,0,35,204l35-35,29-29,29-29a8,8,0,0,1,11.31,0l29,29,29,29,35,35a8,8,0,0,0,5.6,3.2c.15,0,.31,0,.46,0a8,8,0,0,0,5.66-2.34A95.34,95.34,0,0,0,228.24,49.51Z"
                opacity="0"
              />
              <path d="M128,24a80,80,0,0,0-80,80c0,72,80,128,80,128s80-56,80-128A80,80,0,0,0,128,24Zm0,112a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z" />
            </svg>
            Share Location
          </a>
        </div>
        <div className="map-details">
          <div className="map-details-tag">Details</div>
          <div className="map-details-list">
            <div className="mdi">
              <div className="mdi-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="3" width="14" height="18" rx="1" />
                  <path d="M9 21v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4" />
                  <line x1="9" y1="7" x2="9.01" y2="7" />
                  <line x1="15" y1="7" x2="15.01" y2="7" />
                  <line x1="9" y1="11" x2="9.01" y2="11" />
                  <line x1="15" y1="11" x2="15.01" y2="11" />
                </svg>
              </div>
              <div className="mdi-body">
                <span className="mdi-label">Building No.</span>
                <span className="mdi-value">7450</span>
              </div>
            </div>
            <div className="mdi">
              <div className="mdi-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="9" y1="4" x2="4" y2="20" />
                  <line x1="15" y1="4" x2="20" y2="20" />
                  <line x1="10.4" y1="14" x2="13.6" y2="14" />
                  <line x1="9.5" y1="17" x2="14.5" y2="17" />
                </svg>
              </div>
              <div className="mdi-body">
                <span className="mdi-label">Street</span>
                <span className="mdi-value">Adam Ibn Rabiah Street</span>
              </div>
            </div>
            <div className="mdi">
              <div className="mdi-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <div className="mdi-body">
                <span className="mdi-label">District</span>
                <span className="mdi-value">Al Malaz District</span>
              </div>
            </div>
            <div className="mdi">
              <div className="mdi-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21V10l5-4 5 4v11" />
                  <path d="M13 21V6l4-3 4 3v15" />
                  <line x1="3" y1="21" x2="21" y2="21" />
                </svg>
              </div>
              <div className="mdi-body">
                <span className="mdi-label">City</span>
                <span className="mdi-value">Riyadh</span>
              </div>
            </div>
            <div className="mdi">
              <div className="mdi-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 21V4" />
                  <path d="M5 4h13l-3 4 3 4H5" />
                </svg>
              </div>
              <div className="mdi-body">
                <span className="mdi-label">Country</span>
                <span className="mdi-value">Saudi Arabia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
