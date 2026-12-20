const points = [
  "Industry aligned & Government backed",
  "Endorse learners skills to prospective employers",
  "A chance to get employed by partner companies",
  "Higher visibility in nasscom prime career fairs",
  "Fast-track professional growth",
];

export default function Certification({ onAuth }) {
  return (
    <section className="cert" id="certification">
      <div className="cert-left">
        <h2>Unlock exclusive Career Opportunities with nasscom certifications</h2>
        <p>
          Fast track your career by upskilling on FutureSkills Prime, India&apos;s Technology Skilling Hub. Begin by assessing
          your technical aptitude with the Competency Diagnostic Test. Progress with learning content aligned to industry
          standards, choose courses among 12 digital technologies and 10 professional skills. Advance your career with
          assessments by the only standard setting body for tech skills on course completion to become nasscom certified.
        </p>
        <button className="btn-slant" onClick={() => onAuth("signup")}>Get nasscom certified</button>
      </div>
      <div className="cert-right">
        <div className="cert-col">
          {[0, 2, 4].map((i) => (
            <div className="cert-card" key={i}>
              <img src={`/images/cert-icon-${i + 1}.jpg`} alt="" />
              {points[i]}
            </div>
          ))}
        </div>
        <div className="cert-col off">
          {[1, 3].map((i) => (
            <div className="cert-card" key={i}>
              <img src={`/images/cert-icon-${i + 1}.jpg`} alt="" />
              {points[i]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}