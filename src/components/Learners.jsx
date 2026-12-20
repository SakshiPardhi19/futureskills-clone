import Carousel from "./Carousel";

const learners = [
  ["Salakha Gupta", "How a Chartered Accountant Mastered AI | Salakha Gupta's FutureSkills Prime Journey"],
  ["Samyuktha", "Closing the Skills Gap with Full Stack Development | Samyuktha's Story"],
  ["Priyanka Sahoo", "Priyanka Sahoo's Journey from Upskilling on FutureSkills Prime to Career Growth"],
  ["Manish M", "Manish's Cybersecurity Competency Enhanced by FutureSkills Prime"],
  ["Ayasha Kumari Mandal", "Ayasha's Success Story: RedHat Sys Admin Course A Game-Changer for Women in IT"],
  ["Asish Vishnu Kalikiripalli", "Elevate Your IT Career with Asish's Top Pick: RedHat's Linux System Administration Course"],
];

export default function Learners() {
  return (
    <section className="learners" id="learners">
      <h2>Hear what our learners have to say</h2>
      <p className="sub">Discover how FutureSkills Prime is helping learners build a brighter future</p>
      <Carousel>
        {learners.map(([n, d], i) => (
          <div className="learner" key={n}>
            <img src={`/images/learner-${i + 1}.jpg`} alt={n} draggable={false} />
            <div className="learner-body">
              <h4>{n}</h4>
              <p>{d}</p>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  );
}