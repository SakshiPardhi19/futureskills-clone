import { useState } from "react";

const menu = [
  { label: "Explore Programs", href: "#programs", items: [["Emerging Technologies", "#programs"], ["Professional Skills", "#programs"], ["Popular Courses", "#popular"]] },
  { label: "nasscom Certification", href: "#certification" },
  { label: "Govt Incentive", href: "#popular", items: [["Govt Incentive Eligible Courses", "#popular"], ["FAQs", "#faq"]] },
  { label: "About Us", href: "#about", items: [["About FutureSkills Prime", "#about"], ["Why Us", "#about"], ["Our Partners", "#partners"]] },
  { label: "Employability", href: "#certification", items: [["nasscom Certification", "#certification"], ["Learner Stories", "#learners"]] },
  { label: "Resources", href: "#blogs", items: [["Blogs & Case Studies", "#blogs"], ["Videos", "#videos"], ["FAQs", "#faq"]] },
  { label: "DigiLocker", href: "https://www.digilocker.gov.in/", external: true },
];

const Chevron = () => (
  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M1 1.5l5 5 5-5" />
  </svg>
);

export default function Header({ onAuth }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="top-row">
        <a href="#top" className="logo-wrap" aria-label="FutureSkills Prime home">
          <img src="/images/logos.jpg" alt="MeitY | nasscom | FutureSkills Prime" />
        </a>

        <form className="search" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Search" />
          <button type="submit" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M16 16l5 5" />
            </svg>
          </button>
        </form>

        <div className="top-right">
          <a className="mail" href="mailto:support@futureskillsprime.in">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="#222" strokeWidth="1.6">
              <rect x="1" y="1" width="20" height="14" rx="1.5" />
              <path d="M1.5 2l9.5 7.5L20.5 2" />
            </svg>
            support@futureskillsprime.in
          </a>
          <button className="btn-signup" onClick={() => onAuth("signup")}>Sign Up for Free</button>
          <button className="btn-login" onClick={() => onAuth("login")}>Log in</button>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav className={`navbar ${open ? "open" : ""}`}>
        <ul>
          {menu.map((m) => (
            <li key={m.label} className="nav-item">
              <a
                href={m.href}
                onClick={() => setOpen(false)}
                {...(m.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {m.label}
                {m.items && <Chevron />}
              </a>
              {m.items && (
                <div className="dropdown">
                  {m.items.map(([label, href]) => (
                    <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <button className="access" aria-label="Accessibility">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff" strokeWidth="1.5">
            <circle cx="13" cy="13" r="11.5" />
            <circle cx="13" cy="7" r="1.6" fill="#fff" />
            <path d="M7 10.5h12M13 10.5V16M13 16l-3 5M13 16l3 5" />
          </svg>
        </button>
      </nav>
    </header>
  );
}