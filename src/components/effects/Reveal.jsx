import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  distance = 45,
  once = true,
}) {
  const prefersReducedMotion =
    usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: distance,
        // filter: "blur(12px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        // filter: "blur(0px)",
      }}
      viewport={{
        once,
        amount: 0.2,
      }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}