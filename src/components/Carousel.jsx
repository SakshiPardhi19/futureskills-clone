import { useState } from "react";
import Carousel from "./Carousel";
import Icon from "./Icon";

// [title, description, icon]  -> add a 4th value (photo file name in /public/images) to show a photo instead
const emerging = [
  ["3D Printing & Modeling", "Master 3D skills with industry-leading software and techniques through comprehensive courses.", "cube"],
  ["Big Data Analytics", "Build a solid foundation in data analytics and master advanced techniques to solve complex business challenges.", "chart"],
  ["Blockchain", "Enhance your expertise in blockchain technology and innovate traditional business models.", "chain"],
  ["Cloud Computing", "Gain cloud computing proficiency and develop job-ready skills.", "cloud"],
  ["Artificial Intelligence", "Develop industry-relevant, job-ready skills with AI and machine-learning courses.", "ai"],
  ["Cybersecurity", "Learn key skills to protect organisations from cyber threats and advance your career.", "shield"],
  ["Robotic Process Automation", "Learn cutting-edge tools to automate repetitive business processes.", "robot"],
  ["Semiconductors", "Accelerate your career in semiconductor technology.", "chip"],
  ["Quantum Computing", "Understand the future of computation and unlock new possibilities.", "atom"],
  ["Internet Of Things", "Create smarter environments with practical IoT courses.", "wifi"],
  ["Virtual Reality", "Learn in-demand skills and create immersive experiences.", "vr"],
  ["Web & Mobile Development", "Become a web and mobile architect and craft modern digital experiences.", "devices"],
];

const professional = [
  ["Product Management", "Master product management with proven strategies and tools.", "layers"],
  ["Program Management", "Learn methodologies and best practices for managing large programs.", "kanban"],
  ["Digital Leadership", "Develop digital leadership skills with expert guidance and real-world strategies.", "flag"],
  ["Collaboration & Teamwork", "Strengthen collaboration and teamwork with practical strategies.", "users"],
  ["Creative Problem Solving & Critical Thinking", "Build essential critical thinking and problem-solving abilities.", "bulb"],
  ["Project Management", "Elevate your project management skills with expert-led courses.", "calendar"],
  ["Influencing and Negotiation", "Learn negotiation and influencing strategies with expert insights.", "chat"],
  ["Innovation and Design Thinking", "Use design thinking tools and techniques to innovate.", "pen"],
  ["Continuous Learning", "Stay ahead in your field by building a habit of continuous learning.", "book"],
  ["Effective Communication", "Communicate clearly and confidently with engaging strategies.", "mic"],
];

const hues = [["#0b2a4a", "#1f6f8b"], ["#1b1f4b", "#5a3d99"], ["#0e3b3b", "#2c8c7a"], ["#3a1c2f", "#a5475f"], ["#10294f", "#2f6bd1"]];

const Arrow = () => (
  <svg width="26" height="11" viewBox="0 0 34 12" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M0 6h32M27 1l5 5-5 5" />
  </svg>
);

function TechCard({ title, desc, icon, img, idx }) {
  const [a, b] = hues[idx % hues.length];
  const bg = img
    ? `url(/images/${img}) center top / cover no-repeat, #0a1624`
    : `linear-gradient(160deg, ${a}, ${b})`;
  return (
    <div className={`tech-card ${img ? "" : "art"}`} style={{ background: bg }}>
      {!img && <div className="tech-icon"><Icon name={icon} size={90} stroke={1.1} /></div>}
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
  const [showAll, setShowAll] = useState(false);
  const list = tab === 0 ? emerging : professional;
  const cards = list.map(([t, d, ic, img], k) => (
    <TechCard key={t} title={t} desc={d} icon={ic} img={img} idx={k} />
  ));

  return (
    <section className="explore" id="programs">
      <h2>Explore FutureSkills Prime</h2>
      <p className="sub">Acquire industry-relevant skills to grow in your career and stand out to prospective employers.</p>

      <div className="tabs">
        {["Emerging Technologies", "Professional Skills"].map((t, k) => (
          <button key={t} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>

      {showAll ? (
        <div className="tech-grid">{cards}</div>
      ) : (
        <Carousel key={tab}>{cards}</Carousel>
      )}

      <button className="view-all" onClick={() => setShowAll(!showAll)}>
        {showAll ? "Show less" : `View all (${list.length})`}
        <svg width="38" height="12" viewBox="0 0 38 12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M0 6h36M31 1l5 5-5 5" /></svg>
      </button>
    </section>
  );
}