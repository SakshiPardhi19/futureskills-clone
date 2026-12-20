import { useEffect, useState } from "react";

// Left yellow scroll-progress bar + right side floating buttons
export default function Floating() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="side-bar"><span style={{ height: `${Math.max(pct * 100, 8)}%` }} /></div>

      <div className="float-box">
        <div className="chat-bubble">
          <strong>Hey there!</strong>
          <span>How can we help you?</span>
        </div>
        <div className="float-btns">
          <a className="fb help" aria-label="Help / FAQs" href="#faq">?</a>
          <button className="fb up" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M4 16l8-8 8 8" /></svg>
          </button>
          <a className="fb chat" aria-label="Email support" href="mailto:support@futureskillsprime.in">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M7 9h10M7 13h6" /></svg>
          </a>
        </div>
      </div>
    </>
  );
}