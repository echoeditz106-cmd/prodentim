import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Apple,
  Flower2,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";

const ingredients = [
  {
    number: "01",
    name: "Lactobacillus Paracasei",
    category: "Probiotic culture",
    icon: Sparkles,
    description:
      "Included as part of the probiotic-inspired formula designed around everyday oral wellness support.",
    accent: "lime",
  },
  {
    number: "02",
    name: "Lactobacillus Reuteri",
    category: "Probiotic culture",
    icon: ShieldCheck,
    description:
      "Presented as one of the formula's probiotic components intended for a simple daily wellness routine.",
    accent: "mint",
  },
  {
    number: "03",
    name: "Bifidobacterium Lactis BL-04",
    category: "Probiotic culture",
    icon: Flower2,
    description:
      "A probiotic strain included in the product's broader oral-wellness positioning.",
    accent: "cream",
  },
  {
    number: "04",
    name: "Inulin",
    category: "Prebiotic fibre",
    icon: Leaf,
    description:
      "A plant-derived ingredient commonly used in probiotic and prebiotic supplement formulations.",
    accent: "green",
  },
  {
    number: "05",
    name: "Strawberry Flavour",
    category: "Taste profile",
    icon: Apple,
    description:
      "Used to create the product's fresh strawberry-inspired taste and visual identity.",
    accent: "berry",
  },
];

const formulaPoints = [
  "Probiotic-inspired product positioning",
  "Designed for simple daily use",
  "Fresh strawberry and mint identity",
  "Available through the official website",
];

export default function IngredientsSection() {
  return (
    <section
      id="ingredients"
      className="ingredients-section"
    >
      <div
        className="ingredients-section__ambient ingredients-section__ambient--one"
        aria-hidden="true"
      />

      <div
        className="ingredients-section__ambient ingredients-section__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="ingredients-section__layout">
          <div className="ingredients-section__content">
            <Reveal>
              <span className="ingredients-section__eyebrow">
                <Leaf size={15} />
                Inside the formula
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="ingredients-section__title">
                A probiotic-inspired blend with a{" "}
                <span>fresh daily identity.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="ingredients-section__description">
                ProDentim is presented as an oral wellness supplement
                containing probiotic cultures and supporting ingredients
                intended for a simple daily routine.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="ingredients-section__summary">
                <span className="ingredients-section__summary-label">
                  Formula overview
                </span>

                <div className="ingredients-section__summary-grid">
                  {formulaPoints.map((point) => (
                    <div
                      key={point}
                      className="ingredients-section__summary-item"
                    >
                      <span />

                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal
              className="ingredients-section__actions"
              delay={0.28}
            >
              <AffiliateButton trackingContent="ingredients-primary-cta">
                View Formula On Official Website
              </AffiliateButton>

              <a
                href="#benefits"
                className="ingredients-section__secondary-link"
              >
                Explore potential benefits
                <ArrowUpRight size={17} />
              </a>
            </Reveal>

            <Reveal delay={0.34}>
              <p className="ingredients-section__disclaimer">
                Ingredient details, serving information and product
                labelling should always be verified on the official
                product page before purchase.
              </p>
            </Reveal>
          </div>

          <div className="ingredients-stack">
            {ingredients.map(
              (
                {
                  number,
                  name,
                  category,
                  icon: Icon,
                  description,
                  accent,
                },
                index
              ) => (
                <motion.article
                  key={name}
                  className={`ingredient-card ingredient-card--${accent}`}
                  initial={{
                    opacity: 0,
                    x: 55,
                    rotateY: -8,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  whileHover={{
                    x: -10,
                    rotateY: 4,
                    scale: 1.015,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="ingredient-card__top">
                    <span className="ingredient-card__number">
                      {number}
                    </span>

                    <span className="ingredient-card__icon">
                      <Icon size={23} />
                    </span>
                  </div>

                  <div className="ingredient-card__content">
                    <span className="ingredient-card__category">
                      {category}
                    </span>

                    <h3>{name}</h3>

                    <p>{description}</p>
                  </div>

                  <span className="ingredient-card__accent-line" />
                </motion.article>
              )
            )}
          </div>
        </div>

        <Reveal
          className="ingredients-feature-strip"
          delay={0.18}
        >
          <div className="ingredients-feature-strip__content">
            <span>Formula spotlight</span>

            <h3>
              Designed to complement—not replace—brushing, flossing
              and professional dental care.
            </h3>
          </div>

          <AffiliateButton
            trackingContent="ingredients-strip-cta"
            className="ingredients-feature-strip__cta"
          >
            Check Current Availability
          </AffiliateButton>
        </Reveal>
      </Container>
    </section>
  );
}