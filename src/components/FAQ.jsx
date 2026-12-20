import { useState } from "react";

const faqs = [
  ["What is FutureSkills Prime?", "FutureSkills Prime is a digital skilling initiative by nasscom & MeitY, aimed at making India a Digital Talent Nation. It offers courses and pathways in 12 digital technologies and 10 professional skills."],
  ["Who can learn on FutureSkills Prime?", "Students, working professionals and anyone who wants to build in-demand technology skills can sign up and start learning."],
  ["How do I become nasscom certified?", "Begin with the Competency Diagnostic Test, progress with learning content aligned to industry standards, and complete the assessment after the course to become nasscom certified."],
  ["What does 'Govt Incentive Eligible' mean?", "Courses with this tag are eligible for Govt. of India incentives on course completion."],
  ["Are the courses aligned with national standards?", "Yes. Our courses, pathways and nasscom certification programs are aligned with National Occupational Standards (NOS) and the National Skills Qualification Framework (NSQF)."],
  ["How can I get help or support?", "Write to support@futureskillsprime.in and the support team will assist you."],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <h2>Frequently Asked Questions</h2>
      <p className="sub">Quick answers to the most common questions about FutureSkills Prime</p>
      <div className="faq-list">
        {faqs.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div className={`faq-item ${isOpen ? "open" : ""}`} key={q}>
              <button className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                {q}
                <span className="faq-icon">{isOpen ? "−" : "+"}</span>
              </button>
              <div className="faq-a"><p>{a}</p></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}