const areas = [
 ['Civil Law','Guidance for civil disputes, claims and legal proceedings.','/images/1.png','01'],
 ['Family Law','Support with family matters and related legal processes.','/images/2.png','02'],
 ['Property Law','Assistance with property matters, ownership and documentation.','/images/3.png','03'],
 ['Criminal Law','Legal support and guidance for criminal law matters.','/images/4.png','04'],
 ['Corporate & Business Law','Legal matters affecting businesses, companies and commercial activity.','/images/1.png','05'],
 ['Immigration Law','Guidance on immigration-related questions and processes.','/images/2.png','06'],
 ['Employment & Labour Law','Workplace rights, employment issues and labour matters.','/images/3.png','07'],
 ['Contract & Commercial Law','Review and guidance relating to agreements and commercial disputes.','/images/4.png','08'],
 ['Tax & Finance Law','Support with tax, banking and financial legal concerns.','/images/1.png','09'],
 ['Intellectual Property','Guidance on protecting creative work, brands and intellectual property.','/images/2.png','10'],
 ['Consumer Protection','Help understanding consumer rights and related disputes.','/images/3.png','11'],
 ['Other Legal Matters','Tell us what you need help with and we will guide you.','/images/4.png','12']
];


export default function PracticeAreas() {
  return (
    <section className="section practice" id="practice">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow dark">
            HOW WE CAN HELP
          </span>

          <h2>
            Areas of <em>legal practice</em>
          </h2>

          <p>
            Select a service to tell us what your enquiry is about.
          </p>
        </div>

        <div className="practice-grid">
          {areas.map(([title, desc, img, num]) => (
            <article className="practice-card" key={title}>
              <div className="practice-num">{num}</div>

              <div className="practice-icon">§</div>

              <h3>{title}</h3>

              <p>{desc}</p>

              <a href="#contact">
                Enquire about this <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
