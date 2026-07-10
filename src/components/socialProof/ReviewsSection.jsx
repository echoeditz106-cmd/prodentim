import { motion } from "framer-motion";
import {
  BadgeCheck,
  ExternalLink,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";

const reviewHighlights = [
  {
    number: "01",
    title: "Simple daily format",
    description:
      "Many supplement shoppers prefer products that can fit into an existing morning or evening routine without adding unnecessary complexity.",
    label: "Routine priority",
  },
  {
    number: "02",
    title: "Fresh product identity",
    description:
      "The strawberry-and-mint presentation gives ProDentim a more distinctive identity than many traditional oral-care supplements.",
    label: "Product experience",
  },
  {
    number: "03",
    title: "Official-site transparency",
    description:
      "Visitors can review current bundles, serving information, pricing and guarantee details directly on the official product page.",
    label: "Buying confidence",
  },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Official product destination",
    description:
      "Every purchase CTA redirects visitors to the official ProDentim website.",
  },
  {
    icon: BadgeCheck,
    title: "No fabricated endorsements",
    description:
      "This page does not present invented dentists, celebrities or fake verified-customer identities.",
  },
  {
    icon: ExternalLink,
    title: "Review before purchasing",
    description:
      "Check current labels, policies, bundles and product information before placing an order.",
  },
];

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="reviews-section"
    >
      <div
        className="reviews-section__ambient reviews-section__ambient--one"
        aria-hidden="true"
      />

      <div
        className="reviews-section__ambient reviews-section__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="reviews-section__heading">
          <Reveal>
            <span className="reviews-section__eyebrow">
              <Sparkles size={15} />
              Product experience
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2>
              What shoppers commonly look for in a{" "}
              <span>daily oral supplement.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p>
              Rather than presenting unverified testimonials, this
              section highlights the practical qualities visitors may
              consider before deciding whether ProDentim fits their
              routine.
            </p>
          </Reveal>
        </div>

        <div className="reviews-highlight-grid">
          {reviewHighlights.map(
            (
              {
                number,
                title,
                description,
                label,
              },
              index
            ) => (
              <motion.article
                key={number}
                className="review-highlight-card"
                initial={{
                  opacity: 0,
                  y: 42,
                  scale: 0.97,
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
                  y: -9,
                  rotateX: 2,
                  rotateY: index % 2 === 0 ? 2 : -2,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="review-highlight-card__number">
                  {number}
                </span>

                <span className="review-highlight-card__quote">
                  <Quote size={24} />
                </span>

                <span className="review-highlight-card__label">
                  {label}
                </span>

                <h3>{title}</h3>

                <p>{description}</p>

                <div className="review-highlight-card__rating">
                  <Star size={16} fill="currentColor" />
                  <span>Product consideration point - not a customer rating</span>
                </div>
              </motion.article>
            )
          )}
        </div>

        <div className="reviews-trust-panel">
          <Reveal className="reviews-trust-panel__content">
            <span className="reviews-trust-panel__eyebrow">
              Responsible promotion
            </span>

            <h3>
              Clear information matters more than exaggerated claims.
            </h3>

            <p>
              Individual experiences can vary. Product information,
              availability and current customer feedback should be
              reviewed through the official website and other
              trustworthy sources.
            </p>

            <AffiliateButton
              trackingContent="reviews-trust-cta"
            >
              Review ProDentim On The Official Website
            </AffiliateButton>
          </Reveal>

          <div className="reviews-trust-list">
            {trustPoints.map(
              (
                {
                  icon: Icon,
                  title,
                  description,
                },
                index
              ) => (
                <Reveal
                  key={title}
                  className="reviews-trust-item"
                  delay={index * 0.09}
                >
                  <span className="reviews-trust-item__icon">
                    <Icon size={21} />
                  </span>

                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </div>

        <Reveal
          className="reviews-disclosure-panel"
          delay={0.16}
        >
          <div className="reviews-disclosure-panel__icon">
            <BadgeCheck size={26} />
          </div>

          <div>
            <span>Review disclosure</span>

            <p>
              The cards above describe general product-selection
              priorities and are not direct customer testimonials.
              Replace them only with reviews you are authorised to use
              and can verify.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}