const row1 = [
  ["40.2L+", "Registered users"],
  ["32L+", "Enrolments"],
  ["2800+", "Courses & Pathways"],
  ["17", "State Govt. Partnerships"],
  ["2500+", "Academic Institutions"],
  ["150+", "Corporates"],
  ["2.4Cr+", "Badges Awarded"],
];
const row2 = [
  ["41%", "Percentage of women learners"],
  ["740", "Tier 2 and Tier 3 Cities"],
];

export default function Stats() {
  return (
    <section className="stats">
      <h2>Transforming Futures, One Skill at a time</h2>
      <p>Our Journey of Empowering Over 2 million Learners with Cutting-Edge Digital Skills</p>
      <div className="stats-row">
        {row1.map(([n, l]) => (
          <div key={l}><strong>{n}</strong><span>{l}</span></div>
        ))}
      </div>
      <div className="stats-row r2">
        {row2.map(([n, l]) => (
          <div key={l}><strong>{n}</strong><span>{l}</span></div>
        ))}
      </div>
    </section>
  );
}