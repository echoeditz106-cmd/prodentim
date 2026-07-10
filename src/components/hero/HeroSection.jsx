import { motion } from "framer-motion";
import {
  ArrowDown,
  Check,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import Container from "../common/Container";
import AffiliateButton from "../common/AffiliateButton";
import ProbioticParticles from "./ProbioticParticles";
import ProductCanvas from "../product3d/ProductCanvas";

const benefitItems = [
  "Simple daily oral wellness routine",
  "Probiotic-inspired formula",
  "Available through the official website",
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Official website",
    description: "Secure order destination",
  },
  {
    icon: Sparkles,
    title: "Daily routine",
    description: "Simple oral wellness support",
  },
  {
    icon: Star,
    title: "Premium formula",
    description: "Made for everyday use",
  },
];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <ProbioticParticles />

      <Container className="hero-section__container">
        <div className="hero-section__content">
          <motion.div
            className="hero-section__eyebrow"
            initial={{
              opacity: 0,
              y: 22,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.1,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <span className="hero-section__eyebrow-icon">
              <Sparkles size={15} />
            </span>

            A smarter way to support your oral routine
          </motion.div>

          <motion.h1
            className="hero-section__title"
            initial={{
              opacity: 0,
              y: 45,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.25,
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Meet the probiotic-inspired approach to{" "}
            <span className="hero-section__title-highlight">
              everyday oral wellness.
            </span>
          </motion.h1>

          <motion.p
            className="hero-section__description"
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.45,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Discover ProDentim, a daily oral wellness
            supplement designed to fit into a simple routine.
            Learn about the formula and visit the official
            website to check current availability.
          </motion.p>

          <motion.ul
            className="hero-benefits"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.65,
              duration: 0.9,
            }}
          >
            {benefitItems.map((item, index) => (
              <motion.li
                key={item}
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 2.75 + index * 0.1,
                  duration: 0.65,
                }}
              >
                <span>
                  <Check size={15} strokeWidth={3} />
                </span>

                {item}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            className="hero-section__actions"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 3,
              duration: 0.85,
            }}
          >
            <AffiliateButton
              className="hero-primary-cta"
              trackingContent="cinematic-hero-primary"
            >
              Check ProDentim Availability
            </AffiliateButton>

            <a
              href="#how-it-works"
              className="hero-secondary-cta"
            >
              Explore how it works

              <span>
                <ArrowDown size={17} />
              </span>
            </a>
          </motion.div>

          <motion.p
            className="hero-section__disclosure"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 3.25,
              duration: 0.8,
            }}
          >
            Advertisement disclosure: this page may earn a
            commission from qualifying purchases.
          </motion.p>
        </div>

        <motion.div
          className="hero-section__visual"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.9,
            duration: 1,
          }}
        >
          <ProductCanvas
            className="hero-product-canvas"
            bottleScale={6}
            bottlePosition={[0, -0.62, 0]}
            cameraPosition={[0, 0.12, 4.55]}
            cameraFov={33}
          />
        </motion.div>
      </Container>

      <Container className="hero-trust-strip">
        {trustItems.map(
          ({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              className="hero-trust-item"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 3.35 + index * 0.12,
                duration: 0.75,
              }}
            >
              <span className="hero-trust-item__icon">
                <Icon size={20} />
              </span>

              <span>
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
            </motion.div>
          )
        )}
      </Container>

      <motion.a
        href="#how-it-works"
        className="hero-scroll-indicator"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
          y: [0, 7, 0],
        }}
        transition={{
          opacity: {
            delay: 3.8,
            duration: 1,
          },
          y: {
            delay: 4,
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        aria-label="Scroll to learn more"
      >
        <span>Scroll to discover</span>
        <ArrowDown size={17} />
      </motion.a>
    </section>
  );
}