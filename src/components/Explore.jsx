import { useState } from "react";
import Carousel from "./Carousel";

const emerging = [
  ["3D Printing & Modeling", "Master 3D skills with industry-leading software and techniques through comprehensive courses.", "tech-3d.jpg"],
  ["Big Data Analytics", "Build a solid foundation in Data Analytics and master advanced techniques to solve complex business challenges.", "tech-bigdata.jpg"],
  ["Blockchain", "Enhance your expertise in Blockchain technology and innovate traditional business models.", "tech-blockchain.jpg"],
  ["Cloud Computing", "Gain cloud computing proficiency and develop job-ready skills.", "tech-cloud.jpg"],
  ["Artificial Intelligence", "Develop industry-relevant, job-ready skills with AI & ML courses."],
  ["Cybersecurity", "Master key cybersecurity skills and advance your career in protecting organizations from cyber threats."],
  ["Robotic Process Automation", "Embrace the revolution of Robotic Process Automation by learning cutting-edge technologies."],
  ["Semiconductors", "Accelerate your career in Semiconductor technology."],
  ["Quantum Computing", "Master the future of computation & unlock groundbreaking possibilities."],
  ["Internet Of Things", "Create smarter environments and improve the efficiency of daily operations with practical IoT courses."],
  ["Virtual Reality", "Master in-demand skills & create extraordinary experiences."],
  ["Web & Mobile Development", "Become a web & mobile architect and craft cutting-edge digital experiences."],
];

const professional = [
  ["Product Management", "Master Product Management with industry-proven strategies and tools."],
  ["Program Management", "Master the art of Program Management with cutting-edge methodologies and best practices."],
  ["Digital Leadership", "Develop cutting-edge digital leadership skills with expert guidance and real-world strategies."],
  ["Collaboration & Teamwork", "Enhance your collaboration and teamwork skills with practical strategies and tools."],
  ["Creative Problem Solving & Critical Thinking", "Develop essential critical thinking and problem-solving abilities."],
  ["Project Management", "Elevate your project management skills with expert-led courses."],
  ["Influencing and Negotiation", "Master negotiation and influencing strategies with expert-driven insights."],
  ["Innovation and Design Thinking", "Unlock the power of Design Thinking with practical tools and techniques."],
  ["Continuous Learning", "Stay ahead in your field with courses designed to foster continuous learning."],
  ["Effective Communication", "Enhance your Effective Communication skills with engaging strategies."],
];

const hues = [["#0b2a4a", "#1f6f8b"], ["#1b1f4b", "#5a3d99"], ["#0e3b3b", "#2c8c7a"], ["#3a1c2f", "#a5475f"], ["#10294f", "#2f6bd1"]];

const Arrow = () => (
  <svg width="26" height="11" viewBox="0 0 34 12" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M0 6h32M27 1l5 5-5 5" />
  </svg>
);

function TechCard({ title, desc, img, idx }) {
  const [a, b] = hues[idx % hues.length];
  const bg = img
    ? `url(/images/${img}) center top / 100% auto no-repeat, #0a1624`
    : `linear-gradient(160deg, ${a}, ${b})`;
  return (
    <div className="tech-card" style={{ background: bg }}>
      <div className="tech-title">{title}</div>
      <div className="tech-hover">
        <h4>{title}</h4>
        <p>{desc}</p>
        <a href="#popular">Explore <Arrow /></a>
      </div>
    </div>
  );
}

export default function Explore() {
  const [tab, setTab] = useState(0);
  const list = tab === 0 ? emerging : professional;
  return (
    <section className="explore" id="programs">
      <h2>Explore FutureSkills Prime</h2>
      <p className="sub">Acquire industry-relevant skills to grow in your career and stand out to prospective employers.</p>

      <div className="tabs">
        {["Emerging Technologies", "Professional Skills"].map((t, k) => (
          <button key={t} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>

      <Carousel key={tab}>
        {list.map(([t, d, img], k) => (
          <TechCard key={t} title={t} desc={d} img={img} idx={k} />
        ))}
      </Carousel>
      <a className="view-all" href="#popular">View all <svg width="38" height="12" viewBox="0 0 38 12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M0 6h36M31 1l5 5-5 5" /></svg></a>
    </section>
  );
}