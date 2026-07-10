import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export default function CinematicLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(() => !sessionStorage.getItem("prodentim-loader-seen"));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible || reducedMotion) return undefined;

    document.body.classList.add("loader-active");
    const started = performance.now();
    const duration = 1100;
    let frame;

    const update = (now) => {
      const value = Math.min(100, Math.round(((now - started) / duration) * 100));
      setProgress(value);
      if (value < 100) frame = requestAnimationFrame(update);
      else {
        sessionStorage.setItem("prodentim-loader-seen", "1");
        window.setTimeout(() => setIsVisible(false), 180);
      }
    };

    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("loader-active");
    };
  }, [isVisible, reducedMotion]);

  useEffect(() => {
    if (!isVisible) document.body.classList.remove("loader-active");
  }, [isVisible]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="cinematic-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading ProDentim guide, ${progress}%`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="cinematic-loader__glow cinematic-loader__glow--one" />
          <div className="cinematic-loader__glow cinematic-loader__glow--two" />
          <div className="cinematic-loader__content">
            <div className="loader-symbol">
              <span className="loader-symbol__ring loader-symbol__ring--outer" />
              <span className="loader-symbol__ring loader-symbol__ring--inner" />
              <span className="loader-symbol__core">P</span>
            </div>
            <p className="cinematic-loader__eyebrow">Preparing your oral wellness experience</p>
            <h2 className="cinematic-loader__brand">ProDentim</h2>
            <div className="cinematic-loader__progress" aria-hidden="true">
              <span className="cinematic-loader__progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="cinematic-loader__meta"><span>Loading experience</span><strong>{progress}%</strong></div>
          </div>
          <div className="cinematic-loader__footer"><span>Daily oral wellness information</span><span>Independent promotional guide</span></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
