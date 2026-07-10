import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Leaf,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";

const benefits = [
  {
    number: "01",
    icon: Smile,
    title: "Everyday freshness support",
    description:
      "Designed to become part of a daily oral wellness routine focused on freshness and confidence.",
    accent: "lime",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Simple daily habit",
    description:
      "A supplement format intended to fit alongside brushing, flossing and regular dental care.",
    accent: "mint",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Probiotic-inspired formula",
    description:
      "Built around a probiotic-style product concept with a fresh strawberry and mint identity.",
    accent: "green",
  },
  {
    number: "04",
    icon: Clock3,
    title: "Designed for consistency",
    description:
      "Created for people who prefer a straightforward oral wellness addition they can use regularly.",
    accent: "cream",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Official product availability",
    description:
      "Current product bundles, availability and checkout details can be reviewed on the official website.",
    accent: "lime",
  },
  {
    number: "06",
    icon: BadgeCheck,
    title: "Routine-friendly positioning",
    description:
      "Promoted as a supporting wellness product rather than a replacement for professional dental care.",
    accent: "mint",
  },
];

const comparisonItems = [
  {
    label: "Standard routine",
    value: "Brushing and flossing",
  },
  {
    label: "Broader approach",
    value: "Daily oral wellness mindset",
  },
  {
    label: "Product role",
    value: "Supplementary routine support",
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="benefits-section"
    >
      <div
        className="benefits-section__glow benefits-section__glow--one"
        aria-hidden="true"
      />

      <div
        className="benefits-section__glow benefits-section__glow--two"
        aria-hidden="true"
      />

      <Container>
        <div className="benefits-section__heading">
          <Reveal>
            <span className="benefits-section__eyebrow">
              <Sparkles size={15} />
              Everyday wellness benefits
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2>
              Built to fit a more complete{" "}
              <span>oral wellness routine.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p>
              ProDentim is positioned as a simple daily supplement
              designed to complement established oral-care habits and
              a broader wellness-focused lifestyle.
            </p>
          </Reveal>
        </div>

        <div className="benefits-grid">
          {benefits.map(
            (
              {
                number,
                icon: Icon,
                title,
                description,
                accent,
              },
              index
            ) => (
              <motion.article
                key={title}
                className={`benefit-card benefit-card--${accent}`}
                initial={{
                  opacity: 0,
                  y: 45,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.015,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="benefit-card__number">
                  {number}
                </span>

                <span className="benefit-card__icon">
                  <Icon size={24} />
                </span>

                <h3>{title}</h3>

                <p>{description}</p>

                <span className="benefit-card__line" />
              </motion.article>
            )
          )}
        </div>

        <div className="benefits-comparison">
          <Reveal className="benefits-comparison__content">
            <span className="benefits-comparison__eyebrow">
              Routine perspective
            </span>

            <h3>
              ProDentim is designed to sit alongside—not replace—
              familiar oral-care habits.
            </h3>

            <p>
              Brushing, flossing, professional dental care and qualified
              medical advice remain essential parts of oral health.
            </p>

            <AffiliateButton
              trackingContent="benefits-comparison-cta"
            >
              Visit The Official ProDentim Website
            </AffiliateButton>
          </Reveal>

          <Reveal
            className="benefits-comparison__list"
            delay={0.12}
          >
            {comparisonItems.map((item, index) => (
              <div
                key={item.label}
                className="benefits-comparison__item"
              >
                <span className="benefits-comparison__index">
                  0{index + 1}
                </span>

                <div>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal
          className="benefits-cta-panel"
          delay={0.16}
        >
          <div className="benefits-cta-panel__content">
            <span>Ready to learn more?</span>

            <h3>
              Review the current ProDentim offer, product details and
              availability.
            </h3>

            <p>
              Product pricing and bundles may change. Always verify the
              latest information on the official website.
            </p>
          </div>

          <div className="benefits-cta-panel__actions">
            <AffiliateButton
              className="benefits-cta-panel__button"
              trackingContent="benefits-final-cta"
            >
              Check Official Availability
            </AffiliateButton>

            <a
              href="#reviews"
              className="benefits-cta-panel__secondary"
            >
              Continue to reviews
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}