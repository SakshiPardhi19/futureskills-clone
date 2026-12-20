const reasons = [
  "Courses & Pathways in the most in-demand skills at discounted prices",
  "Hackathons & Subject Olympiads with outcome-based assessments & credit assignments",
  "Experiential Learning for building industry-ready skills",
  "Opportunity to Earn Credits via NCrF for industry-defined jobs and competencies",
  "Industry-approved nasscom Certifications to enhance employability",
  "Internships & Job Opportunities with Talent Connect",
  "Govt. of India Incentives on course completion",
  "Engagement with industry experts via Bootcamp & Career Mantra sessions",
];

export default function WhyUs() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <h2 className="section-title">Why Us?</h2>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div className="why-card" key={i}>
              <span className="why-num">{i + 1}</span>
              <p>{r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}