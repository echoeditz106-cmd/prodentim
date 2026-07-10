import { useSmoothScroll } from "./hooks/useSmoothScroll";
import LandingPage from "./pages/LandingPage";

export default function App() {
  useSmoothScroll();

  return <LandingPage />;
}