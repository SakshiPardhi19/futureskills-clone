import Carousel from "./Carousel";

const courses = [
  { t: "GenerativeAI Developer", type: "Course", price: "₹10,000/-", govt: true },
  { t: "AI Specialist - HR and Recruitment", type: "Course", price: "₹10,000/-", govt: true },
  { t: "Quantum Computing Fundamentals", type: "Journey" },
  { t: "AWS Cloud AI Learning Journey", type: "Journey" },
  { t: "AI in Agriculture", type: "Journey" },
];

export default function PopularCourses({ onAuth }) {
  return (
    <section className="popular" id="popular">
      <h2>Popular Courses</h2>
      <Carousel>
        {courses.map((c, i) => (
          <div className="course" key={c.t} onClick={() => onAuth("signup", c.t)}>
            <div className="course-img">
              <img src={`/images/course-${i + 1}.jpg`} alt={c.t} draggable={false} />
              {c.govt && <span className="govt-tag">Govt Incentive Eligible</span>}
            </div>
            <div className="course-body">
              <h4>{c.t}</h4>
              <span className="type-tag">{c.type}</span>
              <div className="price">
                {c.price && (<><strong>{c.price}</strong><small>(Inclusive of all applicable taxes)</small></>)}
              </div>
            </div>
            <div className="course-actions">
              <button className="btn-enrol" onClick={(e) => { e.stopPropagation(); onAuth("signup", c.t); }}>Enrol</button>
              <a href="#popular" onClick={(e) => { e.preventDefault(); onAuth("signup", c.t); }}>Explore</a>
            </div>
          </div>
        ))}
      </Carousel>
      <a className="view-all" href="#programs">View all <svg width="38" height="12" viewBox="0 0 38 12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M0 6h36M31 1l5 5-5 5" /></svg></a>
    </section>
  );
}