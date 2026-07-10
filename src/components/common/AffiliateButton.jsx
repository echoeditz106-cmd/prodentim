import { ArrowUpRight } from "lucide-react";
import { getAffiliateUrl } from "../../utils/openAffiliateLink";

export default function AffiliateButton({
  children,
  className = "",
  trackingContent = "general-cta",
  ...props
}) {
  const href = getAffiliateUrl(trackingContent);

  if (!href) {
    return (
      <span
        className={`affiliate-button affiliate-button--disabled ${className}`}
        aria-disabled="true"
        title="Add the real affiliate URL in src/config/siteConfig.js before publishing"
        {...props}
      >
        <span>{children}</span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    );
  }

  return (
    <a
      className={`affiliate-button ${className}`}
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      {...props}
    >
      <span>{children}</span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
