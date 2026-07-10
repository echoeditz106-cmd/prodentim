import { useEffect, useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../common/Container";
import AffiliateButton from "../common/AffiliateButton";
import { siteConfig } from "../../config/siteConfig";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${
        isScrolled ? "navbar--scrolled" : ""
      }`}
    >
      <Container className="navbar__inner">
        <a
          href="#top"
          className="navbar__brand"
          aria-label="ProDentim home"
          onClick={closeMenu}
        >
          <span className="navbar__brand-icon">
            <ShieldCheck size={20} />
          </span>

          <span>{siteConfig.brandName}</span>
        </a>

        <nav
          className="navbar__desktop-navigation"
          aria-label="Main navigation"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <AffiliateButton
            className="navbar__cta"
            trackingContent="navigation-cta"
          >
            Check Availability
          </AffiliateButton>

          <button
            type="button"
            className="navbar__menu-button"
            aria-label={
              isMenuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={isMenuOpen}
            onClick={() => {
              setIsMenuOpen((current) => !current);
            }}
          >
            {isMenuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="navbar__mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Container className="navbar__mobile-inner">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="navbar__mobile-link"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}

              <AffiliateButton
                className="navbar__mobile-cta"
                trackingContent="mobile-navigation-cta"
              >
                Visit Official Website
              </AffiliateButton>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}