import { useEffect, useState } from "react";
import Icon from "./Icon";

// 7 slides: each has its own colours, big icon and floating chips
const slides = [
  { title: "Discover the Right Tech Path for You", text: "Take a quick skills assessment and get course suggestions that match your goals.", btn: "Start Assessment", href: "#programs", grad: ["#a8a4d3", "#6d63c9"], icon: "compass", chips: [["ai", "AI & ML"], ["cloud", "Cloud"], ["shield", "Security"]] },
  { title: "Learn From Industry Voices", text: "Hear from leaders and creators on building skills that employers value.", btn: "Watch Videos", href: "#videos", grad: ["#58b6c9", "#1b6f9a"], icon: "mic", chips: [["users", "Mentors"], ["chat", "Talks"], ["bulb", "Insights"]] },
  { title: "Real Stories, Real Careers", text: "Meet learners who took the first step and moved ahead in technology.", btn: "Read Stories", href: "#learners", grad: ["#2a8fd8", "#0b4aa8"], icon: "users", chips: [["award", "Certified"], ["rocket", "Career growth"], ["book", "Upskilled"]] },
  { title: "Creative and GenAI Skills", text: "Build creativity and generative-AI skills with guided, hands-on courses.", btn: "Explore Courses", href: "#popular", grad: ["#b45bd0", "#e0457b"], icon: "pen", chips: [["ai", "GenAI"], ["layers", "Design"], ["bulb", "Ideas"]] },
  { title: "Cloud and AI Certifications", text: "Prepare for industry-recognised cloud and machine-learning credentials.", btn: "View Certifications", href: "#certification", grad: ["#7fb7dc", "#2f7fc0"], icon: "cloud", chips: [["ai", "Machine Learning"], ["chip", "Developer"], ["award", "Certified"]] },
  { title: "A Skilling Hub for India", text: "Courses, pathways and certifications for a digital talent nation, together in one place.", btn: "Learn More", href: "#about", grad: ["#1a2c6b", "#0f6a7a"], icon: "flag", chips: [["devices", "12 technologies"], ["kanban", "Pathways"], ["users", "2M+ learners"]] },
  { title: "Start Your Journey Today", text: "From choosing a course to becoming job-ready, everything you need is here.", btn: "Sign Up", action: "signup", grad: ["#f4a21d", "#e2451f"], icon: "rocket", chips: [["book", "Courses"], ["calendar", "Pathways"], ["award", "Certification"]] },
];

export default function Hero({ onAuth }) {
  const [i, setI] = useState(0);
  const go = (d) => setI((i + d + slides.length) % slides.length);

  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 7000);
    return () => clearTimeout(t);
  }, [i]);

  const s = slides[i];
  return (
    <section className="hero" id="top" style={{ background: `linear-gradient(135deg, ${s.grad[0]}, ${s.grad[1]})` }}>
      <div className="hero-art" key={i}>
        <span className="ring r1" />
        <span className="ring r2" />
        <div className="art-main"><Icon name={s.icon} size={120} stroke={1.1} /></div>
        {s.chips.map(([ic, label], k) => (
          <div key={label} className={`art-chip c${k + 1}`}><Icon name={ic} size={22} stroke={2} />{label}</div>
        ))}
      </div>

      <div className="hero-card" key={`t${i}`}>
        <h1>{s.title}</h1>
        <p>{s.text}</p>
        {s.action ? (
          <button className="btn-slant" onClick={() => onAuth(s.action)}>{s.btn}</button>
        ) : (
          <a className="btn-slant" href={s.href}>{s.btn}</a>
        )}
      </div>

      <div className="hero-ctrl">
        <button onClick={() => go(-1)} aria-label="Previous slide">‹</button>
        <button onClick={() => go(1)} aria-label="Next slide">›</button>
        <span>{i + 1}/{slides.length}</span>
      </div>
    </section>
  );
}