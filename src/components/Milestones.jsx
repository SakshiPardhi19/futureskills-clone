import { useEffect, useState } from "react";

const items = [
  "FutureSkills Prime ranked 3rd among 47 digital skilling initiatives globally in the European Commission's 2024 Pact for Skills Report.",
  "Empowering over 2 million learners with cutting-edge digital skills across India.",
  "Industry-backed nasscom certifications aligned with NOS and NSQF.",
  "FutureSkills Prime received the Bharat Nirman Award at the Making India Employable Conference & Awards (MIECA) 2025",
];

export default function Milestones() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % items.length), 4000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <div className="milestones-wrap">
      <div className="milestones">
        <div className="ms-left">
          <h3><span>Prime</span><br />Milestones</h3>
          <p>Shaping the Future of Skills Development in India</p>
        </div>
        <div className="ms-chev" />
        <div className="ms-right"><p>{items[i]}</p></div>
        <div className="ms-dots">
          {items.map((_, k) => (
            <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
}