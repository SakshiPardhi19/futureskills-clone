import { useState } from "react";
import Carousel from "./Carousel";
import Modal from "./Modal";

const videos = [
  ["video-1.jpg", "How India Is Building the World's Largest Digital Workforce! 😳 | Curly Tales"],
  ["video-2.jpg", "FutureSkills Prime | Building a Viksit Bharat through Skills"],
  ["video-3.jpg", "Gaurav Ghai, Tech Career Influencer, on Building your Future with Skills"],
  [null, "Hear from leaders"],
];

export default function Videos() {
  const [active, setActive] = useState(null);
  return (
    <section className="videos" id="videos">
      <h2>Videos</h2>
      <Carousel>
        {videos.map(([img, t]) => (
          <div className="video" key={t} onClick={() => setActive([img, t])}>
            <div className="video-thumb">
              {img ? (
                <img src={`/images/${img}`} alt={t} draggable={false} />
              ) : (
                <div className="video-leader">
                  <small>IAS, MD &amp; CEO<br />Sri G. Ganesh Kumar, APSSDC</small>
                  <em>FutureSkills Prime role in empowering Andhra Pradesh&apos;s Youth with Digital Skills</em>
                  <span className="play">▶</span>
                </div>
              )}
            </div>
            <h4>{t}</h4>
          </div>
        ))}
      </Carousel>

      {active && (
        <Modal wide onClose={() => setActive(null)}>
          <div className="video-modal">
            {active[0] && <img src={`/images/${active[0]}`} alt={active[1]} />}
            <h3>{active[1]}</h3>
            <a className="btn-slant" href="https://www.futureskillsprime.in/" target="_blank" rel="noreferrer">
              Watch on FutureSkills Prime
            </a>
          </div>
        </Modal>
      )}
    </section>
  );
}