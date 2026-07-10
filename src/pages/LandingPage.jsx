// import {
//   Leaf,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";

import CinematicLoader from "../components/loader/CinematicLoader";
import HeroSection from "../components/hero/HeroSection";
import ScrollBottleJourney from "../components/product3d/ScrollBottleJourney";
import ProblemSection from "../components/advertorial/ProblemSection";
import MicrobiomeSection from "../components/advertorial/MicrobiomeSection";
import IngredientsSection from "../components/advertorial/IngredientsSection";
import BenefitsSection from "../components/advertorial/BenefitsSection";
import MidPageCTA from "../components/advertorial/MidPageCTA";
import ReviewsSection from "../components/socialProof/ReviewsSection";
import FaqSection from "../components/conversion/FaqSection";
import FinalCTA from "../components/conversion/FinalCTA";
import MobileStickyCTA from "../components/conversion/MobileStickyCTA";

import AmbientBackground from "../components/effects/AmbientBackground";
import AutoScrollController from "../components/effects/AutoScrollController";
// import CursorGlow from "../components/effects/CursorGlow";
import PageProgress from "../components/effects/PageProgress";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";


// const foundationCards = [
//   {
//     icon: Leaf,
//     title: "Natural Visual Direction",
//     description:
//       "A fresh probiotic-inspired design system built around layered greens, soft cream surfaces and premium botanical details.",
//   },
//   {
//     icon: Sparkles,
//     title: "Cinematic Motion System",
//     description:
//       "Framer Motion, GSAP ScrollTrigger and Lenis are ready for product journeys, parallax scenes and high-impact transitions.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Affiliate-Ready Architecture",
//     description:
//       "Every promotional button uses one centralized destination URL with clear sponsored-link attributes and tracking support.",
//   },
// ];

export default function LandingPage() {
  return (
    <div id="top" className="site-shell">
      <CinematicLoader />

      <AmbientBackground />
      <PageProgress />
      <AutoScrollController />

      <Navbar />

      <main>
        <HeroSection />

        <ScrollBottleJourney />

         <ProblemSection />

         <MicrobiomeSection />

        <IngredientsSection />

        <BenefitsSection />

        <MidPageCTA />

        <ReviewsSection />

        <FaqSection />

        <FinalCTA />

      </main>

      <Footer />

      <MobileStickyCTA />
    </div>
  );
}