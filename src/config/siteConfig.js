export const siteConfig = {
  brandName: "ProDentim",
  affiliateUrl: "",
  defaultCtaText: "Visit The Official Website",
  supportEmail: "",
  autoScroll: {
    enabled: false,
    startDelay: 6500,
    speed: 0.18,
    resumeDelay: 8500,
    bottomOffset: 120,
  },
  navigation: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Benefits", href: "#benefits" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
  ],
  legal: {
    affiliateDisclosure:
      "This website contains affiliate links. We may receive a commission when a purchase is made through one of these links, at no additional cost to you.",
    medicalDisclaimer:
      "The information on this website is for general educational purposes only and is not medical advice. Dietary supplements are not a substitute for brushing, flossing, professional dental care, diagnosis, or treatment. Consult a qualified healthcare professional before using a supplement, especially if you are pregnant, nursing, taking medication, or managing a health condition.",
    fdaDisclaimer:
      "These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.",
    copyright: `© ${new Date().getFullYear()} ProDentim Informational Guide. All rights reserved.`,
  },
};

export function isAffiliateConfigured() {
  try {
    return Boolean(siteConfig.affiliateUrl && new URL(siteConfig.affiliateUrl));
  } catch {
    return false;
  }
}
