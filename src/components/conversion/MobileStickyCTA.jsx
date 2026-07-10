import { ShieldCheck } from "lucide-react";

import AffiliateButton from "../common/AffiliateButton";

export default function MobileStickyCTA() {
  return (
    <aside
      className="mobile-sticky-cta"
      aria-label="ProDentim official website offer"
    >
      <div className="mobile-sticky-cta__content">
        <span className="mobile-sticky-cta__icon">
          <ShieldCheck size={18} />
        </span>

        <div>
          <strong>View ProDentim</strong>
          <small>Official external website</small>
        </div>
      </div>

      <AffiliateButton
        className="mobile-sticky-cta__button"
        trackingContent="mobile-sticky-cta"
        aria-label="Visit the official ProDentim website"
      >
        View Offer
      </AffiliateButton>
    </aside>
  );
}