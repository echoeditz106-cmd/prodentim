import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const particles = [
  {
    id: 1,
    left: "8%",
    top: "18%",
    size: 11,
    duration: 7,
    delay: 0,
  },
  {
    id: 2,
    left: "23%",
    top: "73%",
    size: 7,
    duration: 8,
    delay: 1.2,
  },
  {
    id: 3,
    left: "78%",
    top: "13%",
    size: 9,
    duration: 6.5,
    delay: 0.8,
  },
  {
    id: 4,
    left: "90%",
    top: "62%",
    size: 13,
    duration: 9,
    delay: 2,
  },
  {
    id: 5,
    left: "58%",
    top: "85%",
    size: 6,
    duration: 7.5,
    delay: 1.6,
  },
  {
    id: 6,
    left: "42%",
    top: "9%",
    size: 5,
    duration: 6,
    delay: 2.4,
  },
];

export default function ProbioticParticles() {
  const prefersReducedMotion =
    usePrefersReducedMotion();

  return (
    <div
      className="hero-particles"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="hero-particle"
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
                  y: [0, -24, 8, 0],
                  x: [0, 12, -7, 0],
                  scale: [1, 1.35, 0.85, 1],
                  opacity: [0.2, 0.75, 0.4, 0.2],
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
  );
}