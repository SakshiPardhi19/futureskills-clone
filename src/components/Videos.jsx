import { useState } from "react";
import Carousel from "./Carousel";
import Modal from "./Modal";
import Icon from "./Icon";

// Demo clip (public-domain sample). Replace `src` with your own mp4 file,
// or use `youtube: "VIDEO_ID"` to embed a YouTube video instead.
const DEMO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const videos = [
  { title: "Will AI replace jobs? A candid conversation", icon: "ai", grad: ["#1c2c75", "#7a3fd0"], src: DEMO },
  { title: "Building a Viksit Bharat through skills", icon: "flag", grad: ["#0b3a4a", "#1f8a8a"], src: DEMO },
  { title: "Career advice: build your future with skills", icon: "rocket", grad: ["#10294f", "#2f6bd1"], src: DEMO },
  { title: "Hear from industry leaders", icon: "mic", grad: ["#3a1c2f", "#a5475f"], src: DEMO },
  { title: "How learners are upskilling for the AI era", icon: "users", grad: ["#0e3b3b", "#2c8c7a"], src: DEMO },
  { title: "Inside a nasscom certification journey", icon: "award", grad: ["#4a2a08", "#e0861f"], src: DEMO },
  { title: "State partnerships powering digital skills", icon: "layers", grad: ["#1b1f4b", "#5a3d99"], src: DEMO },
];

export default function Videos() {
  const [active, setActive] = useState(null);
  return (
    <section className="videos" id="videos">
      <h2>Videos</h2>
      <Carousel>
        {videos.map((v) => (
          <div className="video" key={v.title} onClick={() => setActive(v)}>
            <div className="video-thumb art" style={{ background: `linear-gradient(135deg, ${v.grad[0]}, ${v.grad[1]})` }}>
              <div className="v-icon"><Icon name={v.icon} size={90} stroke={1} /></div>
              <span className="play-btn"><Icon name="play" size={22} stroke={0} /></span>
            </div>
            <h4>{v.title}</h4>
          </div>
        ))}
      </Carousel>

      {active && (
        <Modal wide onClose={() => setActive(null)}>
          <div className="video-modal">
            {active.youtube ? (
              <iframe
                src={`https://www.youtube.com/embed/${active.youtube}?autoplay=1`}
                title={active.title}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            ) : (
              <video src={active.src} controls autoPlay playsInline />
            )}
            <h3>{active.title}</h3>
          </div>
        </Modal>
      )}
    </section>
  );
}