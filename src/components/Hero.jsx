import { useEffect, useState } from "react";

const slides = [
  {
    title: "Find Your Best-Fit Technology Path",
    text: "Take our Competency Diagnostic Assessment for personalised tech recommendations matched to your skills and career goals.",
    btn: "Start Now",
    href: "#programs",
  },
  {
    title: "Learn In-Demand Digital Skills",
    text: "Choose from 2800+ courses & pathways across 12 digital technologies and 10 professional skills.",
    btn: "Explore Programs",
    href: "#programs",
  },
  {
    title: "Become nasscom Certified",
    text: "Industry-approved nasscom certifications aligned with NOS and NSQF to boost your employability.",
    btn: "Get Certified",
    href: "#certification",
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const go = (d) => setI((i + d + slides.length) % slides.length);

  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i]);

  const s = slides[i];
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="/images/hero.jpg" alt="Learners using laptops" />
      <div className="hero-card">
        <h1>{s.title}</h1>
        <p>{s.text}</p>
        <a className="btn-slant" href={s.href}>{s.btn}</a>
      </div>
      <div className="hero-ctrl">
        <button onClick={() => go(-1)} aria-label="Previous">‹</button>
        <button onClick={() => go(1)} aria-label="Next">›</button>
        <span>{i + 1}/{slides.length}</span>
      </div>
    </section>
  );
}