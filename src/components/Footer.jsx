const SITE = "https://www.futureskillsprime.in/";
const col = (title, links) => ({ title, links });

const tech1 = ["Artificial Intelligence", "Cybersecurity", "Big Data Analytics", "Semiconductors"];
const tech2 = ["Gen AI", "Cloud Computing", "Internet Of Things", "Robotic Process Automation"];
const blogs = [
  "The Dialect of Machines - How do machines respond to human language?",
  "What is the inherent connection between Robotics and AI?",
  "Why is cybersecurity more important than ever?",
  "AI Ascend: From data enthusiast to AI expert. Ready. Set. Go!",
  "Artificial Intelligence (AI) in Social Media",
  "What is Blockchain?",
];
const cols = [
  col("Company", [["About Us", "#about"], ["Partners", "#partners"], ["Master Trainers and Mentors", SITE], ["Talent Connect", "#certification"]]),
  col("Policies", [["Terms & Conditions", SITE], ["Privacy Policy", SITE], ["Cookie Policy", SITE]]),
  col("Support", [["FAQs", "#faq"], ["Help Center", "#faq"], ["Grievance", SITE], ["Contact Us", "mailto:support@futureskillsprime.in"]]),
  col("Quick Links", [["Our Courses", "#programs"], ["Events", "#blogs"], ["Newsroom", "#blogs"], ["Case Studies", "#blogs"], ["Activate Now", SITE], ["Sitemap", "#top"]]),
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="f-top">
        <div className="f-inner">
          <div className="f-tech">
            <h5>Popular Technologies</h5>
            <div className="f-two">
              <ul>{tech1.map((t) => <li key={t}><a href="#programs">{t}</a></li>)}</ul>
              <ul>{tech2.map((t) => <li key={t}><a href="#programs">{t}</a></li>)}</ul>
            </div>
          </div>
          <div className="f-blogs">
            <h5>Popular Blogs</h5>
            <ul>{blogs.map((b) => <li key={b}><a href="#blogs">{b}</a></li>)}</ul>
          </div>
        </div>
      </div>

      <div className="f-bottom">
        <div className="f-inner f-cols">
          {cols.map((c) => (
            <div key={c.title}>
              <h5>{c.title}</h5>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="f-find">
            <h5>Find us on</h5>
            <div className="social">
              <a href={SITE} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href={SITE} target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
              <a href={SITE} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href={SITE} target="_blank" rel="noreferrer" aria-label="X">𝕏</a>
              <a href={SITE} target="_blank" rel="noreferrer" aria-label="YouTube">▶</a>
            </div>
            <h5 className="reach">Reach Us</h5>
            <a href="mailto:support@futureskillsprime.in" className="f-mail">✉ support@futureskillsprime.in</a>
          </div>
        </div>
        <div className="f-copy">
          <p>This Website belongs to Ministry of Electronics &amp; Information Technology, Government of India and nasscom.</p>
          <p>Copyright @{new Date().getFullYear()} FutureSkills Prime. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}