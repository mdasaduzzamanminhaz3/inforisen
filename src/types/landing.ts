export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  format: "us" | "in";
  iconName: "users" | "settings" | "userCheck" | "clipboard" | "package" | "ticket";
}

export interface PlatformServiceTab {
  id: string;
  name: string;
  brandColor: string;
  badgeText: string;
  title: string;
  description: string;
  ctaText: string;
  imageSrc: string;
}

export interface StepItem {
  roman: string;
  title: string;
  description: string;
  ctaText: string;
  isPrimary?: boolean;
}

export interface OrbitPaymentNode {
  id: string;
  name: string;
  shortLabel: string;
  ring: "inner" | "middle" | "outer";
  positionClass: string;
  accentColor: string;
}

export interface KeyFeatureItem {
  id: string;
  title: string;
  description: string;
  iconType: "api" | "mass" | "drip";
}
export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarSrc: string;
  avatar?: string;
}
export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "star"
    | "layers"
    | "rocket"
    | "dollar"
    | "card"
    | "clock"
    | "headset"
    | "shield"
    | "globe";
}
export interface AdvantageItem {
  id: string;
  iconKey:
    | "star"
    | "chart"
    | "rocket"
    | "moneyBag"
    | "wallet"
    | "clock"
    | "phone"
    | "coin"
    | "globe";
  title: string;
  description: string;
}
export interface FeatureItem {
  id: string;
  iconName: "api" | "massOrder" | "dripFeed" | "instant" | "refill" | "support";
  title: string;
  description: string;
}
export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustBadgeItem {
  id: string;
  platform: "Google" | "Trustpilot" | "Facebook";
  rating: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarSrc: string;
}

export interface CountryItem {
  id: string;
  title: string;
  description: string;
  side: "left" | "right";
  flagCode: "US" | "IN" | "BD" | "UK";
}
export interface CountryPanelItem {
  id: string;
  countryKey: "usa" | "india" | "bangladesh" | "england";
  title: string;
  description: string;
  side: "left" | "right";
}
export interface BlogPostItem {
  id: string;
  imageSrc: string;
  imageAlt: string;
  badge: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
}
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  title?: string;
  description?: string;
}
export interface PaymentGatewayItem {
  id: string;
  name: string;
  accentColor: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}