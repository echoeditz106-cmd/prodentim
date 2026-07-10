import Container from "../common/Container";
import AffiliateButton from "../common/AffiliateButton";
import { siteConfig } from "../../config/siteConfig";

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <div>
            <span className="footer__logo">{siteConfig.brandName}</span>
            <p className="footer__description">
              An independent informational and promotional resource. This website is not the product manufacturer and does not process orders.
            </p>
          </div>
          <AffiliateButton trackingContent="footer-cta">View ProDentim Offer</AffiliateButton>
        </div>

        <nav className="footer__links" aria-label="Legal information">
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
          <a href="/disclaimer.html">Disclaimer</a>
        </nav>

        <div className="footer__legal">
          <p><strong>Affiliate disclosure:</strong> {siteConfig.legal.affiliateDisclosure}</p>
          <p><strong>Health disclaimer:</strong> {siteConfig.legal.medicalDisclaimer}</p>
          <p><strong>FDA disclaimer:</strong> {siteConfig.legal.fdaDisclaimer}</p>
          <p>{siteConfig.legal.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
