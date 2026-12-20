const whys = [
  [<><b>Courses &amp; Pathways</b> in the most in-demand skills at discounted prices</>],
  [<><b>Hackathons &amp; Subject Olympiads</b> with outcome-based assessments &amp; credit assignments</>],
  [<><b>Experiential Learning</b> for building industry-ready skills</>],
  [<>Opportunity to Earn <b>Credits via NCrF</b> for industry-defined jobs and competencies</>],
  [<>Industry-approved <b>nasscom Certifications</b> to enhance employability</>],
  [<>Internships &amp; Job Opportunities with <b>Talent Connect</b></>],
  [<><b>Govt. of India Incentives</b> on course completion</>],
  [<>Engagement with industry experts via <b>Bootcamp &amp; Career Mantra</b> sessions</>],
];

const Arrow = () => (
  <svg width="34" height="12" viewBox="0 0 34 12" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M0 6h32M27 1l5 5-5 5" />
  </svg>
);

function Card({ n, children }) {
  return (
    <div className="why-card">
      <span className="why-num">{n}</span>
      <p>{children}</p>
      <a href="#popular" className="why-link">Explore <Arrow /></a>
    </div>
  );
}

export default function About() {
  const left = whys.filter((_, i) => i % 2 === 0);
  const right = whys.filter((_, i) => i % 2 === 1);
  return (
    <section className="about" id="about">
      <div className="about-left">
        <div className="about-sticky">
          <h2>FutureSkills Prime</h2>
          <h3>India&apos;s Technology Skilling Hub</h3>
          <p className="lead">
            FutureSkills Prime is a digital skilling initiative by nasscom &amp; MeitY, aimed at making India a Digital Talent Nation.
          </p>
          <p>
            FutureSkills Prime is an innovative and evolutionary ecosystem designed to equip learners with cutting-edge skills
            essential in today&apos;s rapidly evolving digital landscape. Our courses, pathways and industry-backed nasscom
            certification programs are aligned with National Occupational Standards (NOS) and National Skills Qualification
            Framework (NSQF), enabling learners to acquire in-demand skills that are highly valued by employers.
          </p>
        </div>
      </div>
      <div className="about-right">
        <h2>Why Us?</h2>
        <div className="why-cols">
          <div className="why-col c1">
            {left.map((t, i) => <Card key={i} n={i * 2 + 1}>{t}</Card>)}
          </div>
          <div className="why-col c2">
            {right.map((t, i) => <Card key={i} n={i * 2 + 2}>{t}</Card>)}
          </div>
        </div>
      </div>
    </section>
  );
}