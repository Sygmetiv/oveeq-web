export default function LocationBannerSection() {
  return (
    <section className="location-banner" data-nav="dark">
      <div className="location-banner-clip">
        <img
          src="/assets/images/riyadh-location-collage-v2.jpg"
          alt="Riyadh skyline silhouetted against a dramatic sunset, with the Kingdom Centre Tower at the horizon"
          loading="lazy"
        />{" "}
        <div className="location-banner-overlay" />
        <div className="location-banner-content">
          <div className="lb-tag">Our Home</div>
          <div className="lb-title">
            Proudly based in <span className="accent">Riyadh</span>, serving clients Kingdom-wide.
          </div>
        </div>
      </div>
    </section>
  );
}
