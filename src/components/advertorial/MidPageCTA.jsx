import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import AffiliateButton from "../common/AffiliateButton";
import Reveal from "../effects/Reveal";
import ProductCanvas from "../product3d/ProductCanvas";

const ctaPoints = [
  "Review current ProDentim availability",
  "Check the latest product bundles",
  "Continue to the official purchase page",
];

export default function MidPageCTA() {
  return (
    <section className="mid-page-cta">
      <div
        className="mid-page-cta__ambient mid-page-cta__ambient--one"
        aria-hidden="true"
      />

      <div
        className="mid-page-cta__ambient mid-page-cta__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="mid-page-cta__panel">
          <div
            className="mid-page-cta__grid"
          >
            <div className="mid-page-cta__content">
              <Reveal>
                <span className="mid-page-cta__eyebrow">
                  <Sparkles size={15} />
                  Explore ProDentim
                </span>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="mid-page-cta__title">
                  Ready to see whether ProDentim fits your{" "}
                  <span>daily oral routine?</span>
                </h2>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mid-page-cta__description">
                  Visit the official ProDentim website to review
                  current pricing, product details, availability and
                  purchasing options.
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <ul className="mid-page-cta__points">
                  {ctaPoints.map((point) => (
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
                className="mid-page-cta__actions"
                delay={0.28}
              >
                <AffiliateButton
                  className="mid-page-cta__primary-button"
                  trackingContent="mid-page-primary-cta"
                >
                  Visit The Official Website
                </AffiliateButton>

                <a
                  href="#reviews"
                  className="mid-page-cta__secondary-link"
                >
                  Continue exploring

                  <ArrowUpRight size={17} />
                </a>
              </Reveal>

              <Reveal delay={0.34}>
                <div className="mid-page-cta__trust-note">
                  <span>
                    <ShieldCheck size={17} />
                  </span>

                  <p>
                    This page may receive a commission from qualifying
                    purchases made through affiliate links.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal
              className="mid-page-cta__visual"
              delay={0.12}
            >
              <div className="mid-page-cta__visual-ring" />

              <motion.div
                className="mid-page-cta__floating-label mid-page-cta__floating-label--top"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Official availability
              </motion.div>

              <motion.div
                className="mid-page-cta__floating-label mid-page-cta__floating-label--bottom"
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Probiotic-inspired formula
              </motion.div>

              <ProductCanvas className="mid-page-product-canvas" />
            </Reveal>
          </div>

          <div className="mid-page-cta__footer">
            <span>
              Independent promotional page
            </span>

            <p>
              Always verify ingredients, directions, policies and
              product claims on the official website before purchasing.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}