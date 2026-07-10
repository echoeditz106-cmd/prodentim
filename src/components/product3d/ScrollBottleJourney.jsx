import {
  Suspense,
  useLayoutEffect,
  useRef,
} from "react";

import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  Check,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import ProDentimBottleModel from "./ProDentimBottleModel";
import AffiliateButton from "../common/AffiliateButton";
import Container from "../common/Container";

gsap.registerPlugin(ScrollTrigger);

const journeySteps = [
  {
    number: "01",
    eyebrow: "Daily wellness routine",
    title:
      "A simple probiotic-inspired addition to your daily oral routine.",
    description:
      "ProDentim is promoted as an oral wellness supplement designed for simple everyday use.",
    icon: Sparkles,
    points: [
      "Simple daily routine",
      "Oral wellness positioning",
      "Available from the official website",
    ],
    side: "right",
  },
  {
    number: "02",
    eyebrow: "Formula identity",
    title:
      "A fresh oral probiotic concept built around everyday support.",
    description:
      "The formula is presented with a clean mint and strawberry product identity.",
    icon: Leaf,
    points: [
      "Probiotic-inspired concept",
      "Fresh product identity",
      "Designed for daily use",
    ],
    side: "left",
  },
  {
    number: "03",
    eyebrow: "Official availability",
    title:
      "Review the latest ProDentim offer through the official website.",
    description:
      "Pricing, product bundles and availability can change over time.",
    icon: ShieldCheck,
    points: [
      "Official purchase page",
      "Current availability",
      "External secure checkout",
    ],
    side: "right",
  },
];

function JourneyBottle({
  bottleRef,
}) {
  return (
    <ProDentimBottleModel
  ref={bottleRef}
  scale={1}
  position={[0, -0.2, 0]}
  rotation={[0.02, 0.18, 0]}
/>
  );
}

export default function ScrollBottleJourney() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const bottleLayerRef = useRef(null);
  const bottleModelRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const bottleLayer = bottleLayerRef.current;
    const bottleModel = bottleModelRef.current;

    if (
      !section ||
      !track ||
      !bottleLayer ||
      !bottleModel
    ) {
      return undefined;
    }

    const cards = gsap.utils.toArray(
      ".scroll-bottle-card",
      section
    );

    const progressFill =
      section.querySelector(
        ".scroll-bottle-journey__progress-fill"
      );

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 861px)",
      () => {
        const getBottleWidth = () =>
          bottleLayer.getBoundingClientRect().width;

        const getLeftPosition = () => {
          const viewportWidth =
            window.innerWidth;

          const bottleWidth =
            getBottleWidth();

          return -(
            viewportWidth / 2 +
            bottleWidth * 0.34
          );
        };

        const getRightPosition = () => {
          const viewportWidth =
            window.innerWidth;

          const bottleWidth =
            getBottleWidth();

          return (
            viewportWidth / 2 +
            bottleWidth * 0.34
          );
        };

        gsap.set(cards, {
          autoAlpha: 0,
          y: 45,
        });

        gsap.set(cards[0], {
          autoAlpha: 1,
          y: 0,
        });

        gsap.set(bottleLayer, {
          x: getLeftPosition(),
        });

        gsap.set(bottleModel.rotation, {
          y: 0.35,
        });

        gsap.set(progressFill, {
          scaleX: 0,
          transformOrigin: "left center",
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=4200",
            scrub: 1.2,
            pin: track,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(
            progressFill,
            {
              scaleX: 0.33,
              duration: 1,
              ease: "none",
            },
            0
          )

          .to(
            bottleLayer,
            {
              x: getLeftPosition,
              duration: 0.35,
              ease: "none",
            },
            0
          )

          .to(
            bottleModel.rotation,
            {
              y: 0.35,
              z: -0.03,
              duration: 0.35,
              ease: "none",
            },
            0
          )

          .to(
            cards[0],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
            },
            0.05
          )

          .to(
            cards[0],
            {
              autoAlpha: 0,
              y: -35,
              duration: 0.22,
            },
            0.75
          )

          .to(
            progressFill,
            {
              scaleX: 0.66,
              duration: 1,
              ease: "none",
            },
            1
          )

          .to(
            bottleLayer,
            {
              x: getRightPosition,
              duration: 1,
              ease: "power2.inOut",
            },
            0.82
          )

          .to(
            bottleModel.rotation,
            {
              y: -0.35,
              z: 0.035,
              duration: 1,
              ease: "power2.inOut",
            },
            0.82
          )

          .to(
            cards[1],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
            },
            1.18
          )

          .to(
            cards[1],
            {
              autoAlpha: 0,
              y: -35,
              duration: 0.22,
            },
            1.75
          )

          .to(
            progressFill,
            {
              scaleX: 1,
              duration: 1,
              ease: "none",
            },
            2
          )

          .to(
            bottleLayer,
            {
              x: getLeftPosition,
              duration: 1,
              ease: "power2.inOut",
            },
            1.82
          )

          .to(
            bottleModel.rotation,
            {
              y: 0.3,
              z: -0.02,
              duration: 1,
              ease: "power2.inOut",
            },
            1.82
          )

          .to(
            cards[2],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
            },
            2.18
          );

        return () => {
          timeline.kill();
        };
      }
    );

    media.add(
      "(max-width: 860px)",
      () => {
        gsap.set(cards, {
          autoAlpha: 1,
          y: 0,
        });

        gsap.set(bottleLayer, {
          x: 0,
        });
      }
    );

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      media.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-bottle-journey"
    >
      <div
        ref={trackRef}
        className="scroll-bottle-journey__track"
      >
        <div className="scroll-bottle-journey__background">
          PRODENTIM
        </div>

        <div
          ref={bottleLayerRef}
          className="scroll-bottle-journey__bottle-layer"
        >
          <Canvas
            camera={{
              position: [0, 0.25, 6.2],
              fov: 31,
            }}
            dpr={[1, 1.3]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference:
                "high-performance",
            }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={1.8} />

              <directionalLight
                position={[4, 6, 5]}
                intensity={3}
              />

              <directionalLight
                position={[-4, 2, 3]}
                intensity={1.6}
                color="#d8ff9c"
              />

              <pointLight
                position={[0, 2, 4]}
                intensity={1.7}
              />

              <JourneyBottle
                bottleRef={bottleModelRef}
              />
            </Suspense>
          </Canvas>
        </div>

        <Container className="scroll-bottle-journey__content">
          <div className="scroll-bottle-journey__heading">
            <span>
              Scroll-driven product story
            </span>

            <h2>
              One bottle. Three stages of the
              ProDentim story.
            </h2>
          </div>

          <div className="scroll-bottle-journey__cards">
            {journeySteps.map(
              ({
                number,
                eyebrow,
                title,
                description,
                icon: Icon,
                points,
                side,
              }) => (
                <article
                  key={number}
                  className={`scroll-bottle-card scroll-bottle-card--${side}`}
                >
                  <span className="scroll-bottle-card__number">
                    {number}
                  </span>

                  <span className="scroll-bottle-card__icon">
                    <Icon size={22} />
                  </span>

                  <span className="scroll-bottle-card__eyebrow">
                    {eyebrow}
                  </span>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  <ul>
                    {points.map((point) => (
                      <li key={point}>
                        <span>
                          <Check
                            size={13}
                            strokeWidth={3}
                          />
                        </span>

                        {point}
                      </li>
                    ))}
                  </ul>

                  {number === "03" && (
                    <AffiliateButton
                      className="scroll-bottle-card__cta"
                      trackingContent="scroll-bottle-final"
                    >
                      Check Official Availability
                    </AffiliateButton>
                  )}
                </article>
              )
            )}
          </div>

          <div className="scroll-bottle-journey__progress">
            <span className="scroll-bottle-journey__progress-fill" />
          </div>
        </Container>
      </div>
    </section>
  );
}