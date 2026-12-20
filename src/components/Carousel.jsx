import { useEffect, useRef, useState } from "react";

// Horizontal drag/scroll carousel with the yellow progress bar underneath
export default function Carousel({ children, className = "" }) {
  const ref = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const [progress, setProgress] = useState(0.3);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setProgress(Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth));
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const onDown = (e) => {
    drag.current = { down: true, x: e.pageX, left: ref.current.scrollLeft };
  };
  const onMove = (e) => {
    if (!drag.current.down) return;
    ref.current.scrollLeft = drag.current.left - (e.pageX - drag.current.x);
  };
  const onUp = () => (drag.current.down = false);

  return (
    <div className={`carousel ${className}`}>
      <div
        className="car-track"
        ref={ref}
        onScroll={update}
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
      >
        {children}
      </div>
      <div className="car-bar">
        <span style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
}