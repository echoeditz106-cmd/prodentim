import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const particles = Array.from(
  { length: 8 },
  (_, index) => ({
    id: index,
    left: `${6 + ((index * 17) % 88)}%`,
    top: `${8 + ((index * 23) % 82)}%`,
    size: 4 + (index % 5) * 3,
    delay: (index % 7) * 0.7,
    duration: 7 + (index % 6) * 1.5,
  })
);

export default function AmbientBackground() {
  const prefersReducedMotion =
    usePrefersReducedMotion();

  return (
    <div
      className="ambient-background"
      aria-hidden="true"
    >
      <div className="ambient-background__grid" />
      <div className="ambient-background__noise" />

      <motion.div
        className="ambient-orb ambient-orb--one"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 80, -20, 0],
                y: [0, -40, 35, 0],
                scale: [1, 1.15, 0.92, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="ambient-orb ambient-orb--two"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -70, 35, 0],
                y: [0, 55, -25, 0],
                scale: [1, 0.9, 1.18, 1],
              }
        }
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="ambient-particles">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="ambient-particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -30, 0],
                    x: [0, 12, -8, 0],
                    opacity: [0.15, 0.65, 0.15],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}