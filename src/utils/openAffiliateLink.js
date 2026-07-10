import { siteConfig, isAffiliateConfigured } from "../config/siteConfig";

export function getAffiliateUrl(trackingContent = "general-cta") {
  if (!isAffiliateConfigured()) return null;
  const url = new URL(siteConfig.affiliateUrl);
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "prodentim-guide");
  if (!url.searchParams.has("utm_medium")) url.searchParams.set("utm_medium", "affiliate");
  url.searchParams.set("utm_content", trackingContent);
  return url.toString();
}
