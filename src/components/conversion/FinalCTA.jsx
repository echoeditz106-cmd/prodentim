import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";
import ProductCanvas from "../product3d/ProductCanvas";

const finalPoints = [
  "Review current product availability",
  "Check the latest bundles and pricing",
  "Continue to the official external checkout",
];

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div
        className="final-cta__ambient final-cta__ambient--one"
        aria-hidden="true"
      />

      <div
        className="final-cta__ambient final-cta__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="final-cta__panel">
          <div className="final-cta__content">
            <Reveal>
              <span className="final-cta__eyebrow">
                <Sparkles size={15} />
                Final product check
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2>
                See the current ProDentim offer on the{" "}
                <span>official website.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="final-cta__description">
                Review the latest product details, bundles, pricing,
                availability and official purchase terms before making
                a decision.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="final-cta__points">
                {finalPoints.map((point) => (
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
              className="final-cta__actions"
              delay={0.28}
            >
              <AffiliateButton
                className="final-cta__button"
                trackingContent="final-primary-cta"
              >
                Visit The Official ProDentim Website
              </AffiliateButton>

              <a
                href="#top"
                className="final-cta__secondary"
              >
                Back to top
                <ArrowUpRight size={17} />
              </a>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="final-cta__trust-note">
                <ShieldCheck size={18} />

                <p>
                  Affiliate disclosure: this website may earn a
                  commission when a qualifying purchase is completed
                  through one of its promotional links.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal
            className="final-cta__visual"
            delay={0.12}
          >
            <div className="final-cta__orbit" />

            <motion.span
              className="final-cta__floating-label final-cta__floating-label--one"
              animate={{
                y: [0, -9, 0],
              }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Official product page
            </motion.span>

            <motion.span
              className="final-cta__floating-label final-cta__floating-label--two"
              animate={{
                y: [0, 9, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Current availability
            </motion.span>

            <ProductCanvas className="final-cta-product-canvas" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}