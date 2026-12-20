import { useState } from "react";

const tabs = ["Key Program Partners", "Program Supporters", "Key Industry", "Training & Content Partners"];

export default function Partners() {
  const [tab, setTab] = useState(0);
  return (
    <section className="partners" id="partners">
      <h2>Our Partners</h2>
      <p className="sub">The only skilling ecosystem to be backed by the IT industry, nasscom and the Indian Government.</p>
      <div className="p-tabs">
        {tabs.map((t, i) => (
          <button key={t} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="p-logos">
        {tab === 0 ? (
          [1, 2, 3, 4, 5].map((n) => <img key={n} src={`/images/partner-${n}.jpg`} alt={`Partner ${n}`} />)
        ) : (
          <p className="p-empty">Add partner logos for “{tabs[tab]}” here.</p>
        )}
      </div>
    </section>
  );
}