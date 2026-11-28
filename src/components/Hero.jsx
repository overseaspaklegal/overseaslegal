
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
          Clarity when
          <br />
          <em>it matters most.</em>
        </h1>

        {/* Description */}
        <p>
          Thoughtful legal guidance for overseas Pakistani individuals,
          families and businesses — wherever your
          next step takes you.
        </p>

        {/* Hero Buttons */}
        <div className="hero-actions">

          <a className="btn btn-gold" href="#contact">
            Speak to our team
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
