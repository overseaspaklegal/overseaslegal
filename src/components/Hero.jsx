
export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Hero Background Overlay */}
      <div className="hero-shade"></div>

      <div className="container hero-content">

        {/* Heading Label */}
        <span className="eyebrow">
          LEGAL GUIDANCE. PERSONAL ATTENTION.
        </span>

        {/* Main Heading */}
        <h1>
          Legal Support 
          <br />
          <em> in Pakistan.</em>
        </h1>

        {/* Description */}
        <p>
         Reliable legal guidance and representation for overseas Pakistanis, families, and businesses. We help you navigate complex legal matters in Pakistan with clarity, confidence, and professional care.
        </p>

        {/* Hero Buttons */}
        <div className="hero-actions">

          <a className="btn btn-gold" href="#contact">
            Get Legal Assistance
            <span>→</span>
          </a>

          <a className="text-link" href="#practice">
            Explore legal services
          </a>

        </div>

      </div>

      {/* Bottom Caption */}
      <div className="hero-caption">
        TRUST · INTEGRITY · DEDICATION
      </div>

    </section>
  );
}
