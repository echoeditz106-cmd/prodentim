import { motion } from "framer-motion";
import {
  AlertCircle,
  Coffee,
  Moon,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";

const problemCards = [
  {
    icon: Coffee,
    number: "01",
    title: "Daily habits can affect freshness",
    description:
      "Coffee, snacks, busy routines and inconsistent oral-care habits can leave people feeling less confident about daily freshness.",
  },
  {
    icon: Moon,
    number: "02",
    title: "Oral care often stops at brushing",
    description:
      "Most routines focus on cleaning the visible surface, while the broader oral environment is rarely considered.",
  },
  {
    icon: AlertCircle,
    number: "03",
    title: "Temporary fixes may feel incomplete",
    description:
      "Mints and quick-refresh products may provide a short-lived feeling without becoming part of a consistent daily wellness routine.",
  },
];

export default function ProblemSection() {
  return (
    <section className="problem-section">
      <div
        className="problem-section__ambient problem-section__ambient--one"
        aria-hidden="true"
      />

      <div
        className="problem-section__ambient problem-section__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="problem-section__layout">
          <div className="problem-section__content">
            <Reveal>
              <span className="problem-section__eyebrow">
                <Sparkles size={15} />
                The overlooked part of oral care
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="problem-section__title">
                What if your oral routine is only addressing
                <span> part of the picture?</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="problem-section__description">
                Many people brush regularly but still look for
                additional ways to support freshness, confidence
                and an everyday oral wellness routine.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="problem-section__quote">
                <span className="problem-section__quote-mark">
                  “
                </span>

                <p>
                  A modern oral routine can be more than a quick
                  morning and evening habit. It can become part of
                  a broader daily wellness approach.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="problem-section__visual">
            <motion.div
              className="problem-orbit"
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                className="problem-orbit__outer"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                className="problem-orbit__middle"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <div className="problem-orbit__core">
                <span className="problem-orbit__core-small">
                  Oral
                </span>

                <strong>Balance</strong>

                <span className="problem-orbit__core-bottom">
                  Daily wellness
                </span>
              </div>

              <motion.span
                className="problem-orbit__node problem-orbit__node--one"
                animate={{
                  scale: [1, 1.35, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.span
                className="problem-orbit__node problem-orbit__node--two"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.span
                className="problem-orbit__node problem-orbit__node--three"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.45, 1, 0.45],
                }}
                transition={{
                  duration: 2.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>
        </div>

        <div className="problem-cards">
          {problemCards.map(
            (
              {
                icon: Icon,
                number,
                title,
                description,
              },
              index
            ) => (
              <Reveal
                key={number}
                className="problem-card"
                delay={index * 0.1}
              >
                <span className="problem-card__number">
                  {number}
                </span>

                <span className="problem-card__icon">
                  <Icon size={22} />
                </span>

                <h3>{title}</h3>

                <p>{description}</p>

                <span className="problem-card__line" />
              </Reveal>
            )
          )}
        </div>

        <Reveal
          className="problem-section__bridge"
          delay={0.18}
        >
          <span className="problem-section__bridge-label">
            The next question
          </span>

          <p>
            Could a probiotic-inspired supplement become part of
            a more complete daily oral wellness routine?
          </p>
        </Reveal>
      </Container>
    </section>
  );
}