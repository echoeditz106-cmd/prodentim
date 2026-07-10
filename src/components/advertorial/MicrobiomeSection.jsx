import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Coffee,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";
import ProductCanvas from "../product3d/ProductCanvas";

const supportPoints = [
  "Designed to fit into a simple daily routine",
  "Probiotic-inspired oral wellness positioning",
  "Available through the official ProDentim website",
];

const ecosystemItems = [
  {
    icon: Coffee,
    label: "Everyday influences",
    description:
      "Food, drinks and daily habits can shape how fresh and comfortable your mouth feels throughout the day.",
    type: "neutral",
  },
  {
    icon: Leaf,
    label: "Balanced routine",
    description:
      "A consistent routine can combine familiar oral-care habits with a broader wellness-focused approach.",
    type: "positive",
  },
  {
    icon: ShieldCheck,
    label: "Daily support",
    description:
      "ProDentim is positioned as a simple supplement intended to complement an everyday oral wellness routine.",
    type: "positive",
  },
];

export default function MicrobiomeSection() {
  return (
    <section
      id="microbiome"
      className="microbiome-section"
    >
      <div
        className="microbiome-section__line"
        aria-hidden="true"
      />

      <Container>
        <div className="microbiome-section__heading">
          <Reveal>
            <span className="microbiome-section__eyebrow">
              <Sparkles size={15} />
              The oral wellness ecosystem
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2>
              A fresh way to think about your{" "}
              <span>daily oral environment.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p>
              Oral care is often presented as a simple clean-and-rinse
              routine. ProDentim introduces a probiotic-inspired
              wellness concept designed to complement familiar daily
              habits.
            </p>
          </Reveal>
        </div>

        <div className="microbiome-section__main">
          <div className="microbiome-section__information">
            <Reveal>
              <div className="microbiome-story-card">
                <span className="microbiome-story-card__number">
                  01
                </span>

                <span className="microbiome-story-card__label">
                  The familiar routine
                </span>

                <h3>
                  Cleaning is important, but consistency matters too.
                </h3>

                <p>
                  Brushing and regular dental care remain essential.
                  Some people also look for simple wellness products
                  that can fit alongside those established habits.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="microbiome-story-card microbiome-story-card--highlight">
                <span className="microbiome-story-card__number">
                  02
                </span>

                <span className="microbiome-story-card__label">
                  The probiotic-inspired idea
                </span>

                <h3>
                  A supplement designed around everyday oral wellness.
                </h3>

                <p>
                  ProDentim is marketed as a daily oral supplement with
                  a probiotic-inspired identity, intended to become a
                  simple part of a broader routine.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="microbiome-support-list">
                {supportPoints.map((point) => (
                  <li key={point}>
                    <span>
                      <Check
                        size={14}
                        strokeWidth={3}
                      />
                    </span>

                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              className="microbiome-section__actions"
              delay={0.24}
            >
              <AffiliateButton
                trackingContent="microbiome-primary-cta"
              >
                View ProDentim On The Official Website
              </AffiliateButton>

              <a
                href="#ingredients"
                className="microbiome-section__secondary-link"
              >
                Explore the formula

                <ArrowUpRight size={17} />
              </a>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="microbiome-section__disclosure">
                This page is an independent promotional resource.
                Product information, pricing and availability should
                be reviewed on the official website.
              </p>
            </Reveal>
          </div>

          <Reveal
            className="microbiome-product-panel"
            delay={0.12}
          >
            <div className="microbiome-product-panel__glow" />

            <div className="microbiome-product-panel__label">
              <span>Daily product spotlight</span>
              <strong>ProDentim</strong>
            </div>

            <ProductCanvas className="microbiome-product-canvas" />

            <motion.div
              className="microbiome-product-panel__badge microbiome-product-panel__badge--top"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Probiotic-inspired
            </motion.div>

            <motion.div
              className="microbiome-product-panel__badge microbiome-product-panel__badge--bottom"
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Daily oral routine
            </motion.div>
          </Reveal>
        </div>

        <div className="microbiome-ecosystem">
          <Reveal className="microbiome-ecosystem__heading">
            <span>Building a more complete routine</span>

            <h3>
              Three ideas working together.
            </h3>
          </Reveal>

          <div className="microbiome-ecosystem__grid">
            {ecosystemItems.map(
              (
                {
                  icon: Icon,
                  label,
                  description,
                  type,
                },
                index
              ) => (
                <Reveal
                  key={label}
                  delay={index * 0.1}
                  className={`microbiome-ecosystem-card microbiome-ecosystem-card--${type}`}
                >
                  <span className="microbiome-ecosystem-card__index">
                    0{index + 1}
                  </span>

                  <span className="microbiome-ecosystem-card__icon">
                    <Icon size={23} />
                  </span>

                  <h4>{label}</h4>

                  <p>{description}</p>
                </Reveal>
              )
            )}
          </div>
        </div>

        <Reveal
          className="microbiome-balance"
          delay={0.15}
        >
          <div className="microbiome-balance__content">
            <span className="microbiome-balance__eyebrow">
              Routine balance
            </span>

            <h3>
              A small daily habit can become part of a larger
              wellness mindset.
            </h3>

            <p>
              ProDentim is not a replacement for brushing, flossing,
              dental check-ups or professional medical advice.
            </p>
          </div>

          <div className="microbiome-balance__visual">
            <div className="microbiome-balance__meter">
              <motion.span
                className="microbiome-balance__fill"
                initial={{
                  scaleX: 0,
                }}
                whileInView={{
                  scaleX: 0.78,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  duration: 1.4,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />

              <motion.span
                className="microbiome-balance__marker"
                initial={{
                  left: "0%",
                  opacity: 0,
                }}
                whileInView={{
                  left: "78%",
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  duration: 1.4,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>

            <div className="microbiome-balance__labels">
              <span>Basic routine</span>
              <span>Broader wellness approach</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}