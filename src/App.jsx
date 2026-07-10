import { Agentation } from "agentation";

import { useSmoothScroll } from "./hooks/useSmoothScroll";
import LandingPage from "./pages/LandingPage";

export default function App() {
  useSmoothScroll();

  return (
    <>
      <LandingPage />

      {/* Agentation sirf development mode mein visible rahega */}
      {import.meta.env.DEV && <Agentation />}
    </>
  );
}

