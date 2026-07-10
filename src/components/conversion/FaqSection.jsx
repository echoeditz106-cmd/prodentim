import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import Reveal from "../effects/Reveal";
import AffiliateButton from "../common/AffiliateButton";
import ProductCanvas from "../product3d/ProductCanvas";

const faqItems = [
  {
    question: "What is ProDentim?",
    answer:
      "ProDentim is promoted as a probiotic-inspired dietary supplement designed to fit into a daily oral wellness routine. It should not replace brushing, flossing, regular dental visits or professional medical advice.",
  },
  {
    question: "How should ProDentim be used?",
    answer:
      "Always follow the current serving directions shown on the official product label and website. Product directions may change, so verify the latest instructions before use.",
  },
  {
    question: "Where can I purchase ProDentim?",
    answer:
      "The calls to action on this page direct visitors to the official ProDentim website, where current availability, bundles, pricing and checkout information can be reviewed.",
  },
  {
    question: "Is ProDentim a replacement for dental care?",
    answer:
      "No. ProDentim should not replace brushing, flossing, dental check-ups, treatment from a qualified professional or prescribed medical care.",
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No individual result can be guaranteed. Experiences may vary depending on routine, health circumstances and other factors. Avoid relying on any promotion that promises certain or immediate results.",
  },
  {
    question: "Should I speak with a healthcare professional first?",
    answer:
      "Consult a qualified healthcare professional before using a dietary supplement, especially if you have a health condition, take medication, are pregnant or nursing, or have concerns about an ingredient.",
  },
  {
    question: "Does this website sell or ship the product?",
    answer:
      "No. This is an independent promotional and informational landing page. Purchases, payments, shipping, returns and customer support are handled by the official product website or its authorised seller.",
  },
];

function FaqItem({
  item,
  index,
  activeIndex,
  setActiveIndex,
}) {
  const isOpen = activeIndex === index;
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <motion.article
      className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
      initial={{
        opacity: 0,
        y: 28,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <button
        id={buttonId}
        type="button"
        className="faq-item__button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => {
          setActiveIndex(isOpen ? null : index);
        }}
      >
        <span className="faq-item__number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="faq-item__question">
          {item.question}
        </span>

        <motion.span
          className="faq-item__toggle"
          animate={{
            rotate: isOpen ? 180 : 0,
          }}
          transition={{
            duration: 0.28,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <ChevronDown size={21} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="faq-item__answer-wrapper"
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              height: {
                duration: 0.42,
                ease: [0.16, 1, 0.3, 1],
              },
              opacity: {
                duration: 0.25,
              },
            }}
          >
            <div className="faq-item__answer">
              <p>{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="faq"
      className="faq-section"
    >
      <div
        className="faq-section__ambient faq-section__ambient--one"
        aria-hidden="true"
      />

      <div
        className="faq-section__ambient faq-section__ambient--two"
        aria-hidden="true"
      />

      <Container>
        <div className="faq-section__heading">
          <Reveal>
            <span className="faq-section__eyebrow">
              <HelpCircle size={15} />
              Frequently asked questions
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2>
              Clear answers before you{" "}
              <span>visit the official offer.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p>
              Review the key points below, then verify current product
              information, serving directions, pricing and policies on
              the official website.
            </p>
          </Reveal>
        </div>

        <div className="faq-section__layout">
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <FaqItem
                key={item.question}
                item={item}
                index={index}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
              />
            ))}
          </div>

          <Reveal
            className="faq-product-panel"
            delay={0.12}
          >
            <div className="faq-product-panel__glow" />

            <span className="faq-product-panel__eyebrow">
              <Sparkles size={14} />
              Product spotlight
            </span>

            <ProductCanvas className="faq-product-canvas" />

            <div className="faq-product-panel__content">
              <span>Need the latest details?</span>

              <h3>
                Visit the official ProDentim website.
              </h3>

              <p>
                Check current pricing, availability, product labels and
                purchase policies directly at the official destination.
              </p>

              <AffiliateButton
                className="faq-product-panel__button"
                trackingContent="faq-panel-cta"
              >
                Check Official Availability
              </AffiliateButton>

              <div className="faq-product-panel__trust">
                <ShieldCheck size={17} />

                <span>
                  External official checkout
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}