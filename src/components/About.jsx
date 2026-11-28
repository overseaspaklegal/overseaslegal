
export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">

        {/* About Image */}
        <div className="about-photo">
          <img
            src="/images/about1.png"
            alt="Legal professional working at a desk"
          />

          <div className="photo-note">
            <b>OVERSEAS LEGAL</b>
            <span>Guidance with purpose</span>
          </div>
        </div>

        {/* About Content */}
        <div className="about-copy">
          <span className="eyebrow dark">
            ABOUT OVERSEAS LEGAL
          </span>

          <h2>
            Legal support built around{' '}
            <em>your needs.</em>
          </h2>

          <p>
            Legal matters can feel complex. Our aim is to make
            the process clearer for overseas pakistanies by listening carefully,
            understanding your concerns and helping you
            identify practical next steps.
          </p>

          <p>
            Whether you are an individual, a family or a
            business, start with a conversation about the
            matter that matters to you.
          </p>

          <a href="#contact" className="under-link">
            Talk to us <span>→</span>
          </a>

          {/* Our Values */}
          <div className="values">

            <div>
              <b>01</b>
              <span>Clear communication</span>
            </div>

            <div>
              <b>02</b>
              <span>Personal attention</span>
            </div>

            <div>
              <b>03</b>
              <span>Professional approach</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

