import {
  NavItem,
  StatItem,
  PlatformServiceTab,
  StepItem,
  OrbitPaymentNode,
  KeyFeatureItem,
  AccordionItem,
  TrustBadgeItem,
  TestimonialItem,
  CountryItem,
  BlogPostItem,
  PaymentGatewayItem,
  FooterColumn,
} from "@/types/landing";
import type { AdvantageItem, FeatureItem } from "@/types/landing";
import type { BenefitAudienceItem } from "@/types/landing";
import type { CountryPanelItem } from "@/types/landing";
import type { FaqItem } from "@/types/landing";


export const COUNTRY_PANELS_DATA: CountryPanelItem[] = [
  {
    id: "best-smm-panel-usa",
    countryKey: "usa",
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
  },
  {
    id: "best-smm-panel-india",
    countryKey: "india",
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
  },
  {
    id: "best-smm-panel-bangladesh",
    countryKey: "bangladesh",
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
  },
  {
    id: "best-smm-panel-uk",
    countryKey: "england",
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
  },
];
export const BENEFIT_AUDIENCE_ITEMS: BenefitAudienceItem[] = [
  {
    id: "digital-marketing-agencies",
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    id: "ecommerce-local-businesses",
    title: "E-commerce & Local Businesses",
    description:
      "Build social proof around your storefront, product launches, and local promotions so new visitors trust your brand faster. Boost post visibility, page credibility, and campaign reach without spending heavily on trial-and-error ad sets.",
  },
  {
    id: "influencers-content-creators",
    title: "Influencers & Content Creators",
    description:
      "Give new videos, reels, and posts initial momentum so organic discovery has a stronger starting signal. Pair steady engagement with drip-feed delivery to keep growth natural across your primary channels.",
  },
  {
    id: "musicians-artists",
    title: "Musicians & Artists",
    description:
      "Support single drops, album releases, music videos, and tour announcements with targeted reach across streaming and social platforms. Keep listeners and fans engaged from day one of a release cycle.",
  },
  {
    id: "startups-new-brands",
    title: "Startups & New Brands",
    description:
      "Establish an active, credible social presence early while keeping marketing spend lean and measurable. Scale outreach across key channels as your product and audience grow.",
  },
  {
    id: "non-profits-event-organisers",
    title: "Non-Profits & Event Organisers",
    description:
      "Amplify awareness drives, charity campaigns, conferences, and community events to reach wider audiences quickly. Share key updates and registrations momentum across social channels efficiently.",
  },
];
export const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    id: "high-quality-engagements",
    iconKey: "star",
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    id: "wide-range-of-services",
    iconKey: "chart",
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    id: "user-friendly-dashboard",
    iconKey: "rocket",
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
  },
  {
    id: "cost-effective-services",
    iconKey: "moneyBag",
    title: "Cost-Effective SMM Services (From $0.01)",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    id: "payment-systems",
    iconKey: "wallet",
    title: "10+ methods Payment Systems",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    id: "orders-start-in-1-minute",
    iconKey: "clock",
    title: "Orders start in 1 minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    id: "fast-24-7-support",
    iconKey: "phone",
    title: "Avg response under 5 minutes (24/7 Support)",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    id: "refund-opportunity",
    iconKey: "coin",
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    id: "country-specific-services",
    iconKey: "globe",
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
];
export const PANEL_FEATURES: FeatureItem[] = [
  {
    id: "api-integration",
    iconName: "api",
    title: "API Integration",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    id: "mass-order",
    iconName: "massOrder",
    title: "Mass Order",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    id: "drip-feed-system",
    iconName: "dripFeed",
    title: "Drip Feed System",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
  {
    id: "instant-automation",
    iconName: "instant",
    title: "Instant Order Engine",
    description:
      "Orders route directly into our automated fulfillment engine within seconds of placement. Most services start processing under a minute with real-time progress updates, eliminating manual queues and keeping client campaigns moving smoothly around the clock.",
  },
  {
    id: "auto-refill",
    iconName: "refill",
    title: "Smart Refill Protection",
    description:
      "Eligible high-retention services include refill support so you can easily top up drops from your dashboard or API. Keep long-term retention metrics steady for client pages, channels, and accounts without starting over.",
  },
  {
    id: "dedicated-support",
    iconName: "support",
    title: "24/7 Ticket & Reseller Support",
    description:
      "Get fast assistance via our built-in support ticket system whenever you need help with an order status, payment verification, or custom reseller volume inquiry. Built to keep agencies and high-volume buyers running without downtime.",
  },
];
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#faq" },
  { label: "Blog", href: "#blog" },
];

export const STATS_DATA: StatItem[] = [
  {
    id: "active-users",
    label: "Total Active Users",
    value: 13485,
    format: "us",
    iconName: "users",
  },
  {
    id: "services",
    label: "Total Services",
    value: 4298,
    format: "us",
    iconName: "settings",
  },
  {
    id: "users",
    label: "Total Users",
    value: 13590,
    format: "us",
    iconName: "userCheck",
  },
  {
    id: "orders",
    label: "Total Orders",
    value: 1390199,
    format: "in",
    iconName: "clipboard",
  },
  {
    id: "completed",
    label: "Total Completed Orders",
    value: 1109869,
    format: "in",
    iconName: "package",
  },
  {
    id: "tickets",
    label: "Total Ticket",
    value: 10561,
    format: "us",
    iconName: "ticket",
  },
];

export const PLATFORM_TABS: PlatformServiceTab[] = [
  {
    id: "facebook",
    name: "Facebook",
    brandColor: "#1877F2",
    badgeText: "f",
    title: "Best SMM Panel for Facebook",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    ctaText: "Our Facebook Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "instagram",
    name: "Instagram",
    brandColor: "#E4405F",
    badgeText: "IG",
    title: "Best SMM Panel for Instagram",
    description:
      "Boost your Instagram profile with real-looking followers, high-retention reel views, story engagement, and instant post likes. Built for creators, influencers, and brands looking for organic-paced growth.",
    ctaText: "Our Instagram Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "youtube",
    name: "YouTube",
    brandColor: "#FF0000",
    badgeText: "YT",
    title: "Best SMM Panel for YouTube",
    description:
      "Accelerate channel monetization with high-retention watch hours, real subscribers, live stream viewers, and targeted video likes delivered safely with drip-feed support.",
    ctaText: "Our YouTube Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    brandColor: "#0A66C2",
    badgeText: "in",
    title: "Best SMM Panel for LinkedIn",
    description:
      "Strengthen your B2B authority and company page credibility with targeted profile followers, post reactions, and professional network engagement.",
    ctaText: "Our LinkedIn Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    brandColor: "#FFFFFF",
    badgeText: "X",
    title: "Best SMM Panel for X (Twitter)",
    description:
      "Amplify your tweets and spaces with instant impressions, reposts, bookmarks, and active profile followers to trend faster in your niche.",
    ctaText: "Our X (Twitter) Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "tiktok",
    name: "TikTok",
    brandColor: "#00F2EA",
    badgeText: "TT",
    title: "Best SMM Panel for TikTok",
    description:
      "Push your short-form videos onto the For You Page with ultra-fast views, shares, saves, and real followers starting at wholesale rates.",
    ctaText: "Our TikTok Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "telegram",
    name: "Telegram",
    brandColor: "#26A5E4",
    badgeText: "TG",
    title: "Best SMM Panel for Telegram",
    description:
      "Grow your Telegram channels and crypto/community groups rapidly with non-drop members, post views, and emoji reactions.",
    ctaText: "Our Telegram Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "spotify",
    name: "Spotify",
    brandColor: "#1DB954",
    badgeText: "SP",
    title: "Best SMM Panel for Spotify",
    description:
      "Increase monthly listeners, track plays, and playlist placements to help independent musicians and labels reach algorithmic playlists.",
    ctaText: "Our Spotify Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "soundcloud",
    name: "Sound Cloud",
    brandColor: "#FF5500",
    badgeText: "SC",
    title: "Best SMM Panel for SoundCloud",
    description:
      "Get genuine plays, reposts, likes, and followers on your tracks to build social proof and attract organic listeners.",
    ctaText: "Our SoundCloud Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "threads",
    name: "Threads",
    brandColor: "#FFFFFF",
    badgeText: "@",
    title: "Best SMM Panel for Threads",
    description:
      "Build early momentum on Meta's Threads with instant followers, thread likes, and reshares tailored for creators and brands.",
    ctaText: "Our Threads Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "discord",
    name: "Discord",
    brandColor: "#5865F2",
    badgeText: "DC",
    title: "Best SMM Panel for Discord",
    description:
      "Populate your gaming, Web3, or community servers with online and offline members delivered smoothly and reliably.",
    ctaText: "Our Discord Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "traffic",
    name: "Traffic",
    brandColor: "#FF6B1A",
    badgeText: "TR",
    title: "Targeted Website Traffic",
    description:
      "Drive geo-targeted organic, social, and referral visitors to your website or landing pages with customizable bounce rates and session duration.",
    ctaText: "Our Traffic Service",
    imageSrc: "/images/platform-facebook.png",
  },
  {
    id: "shopee",
    name: "Shopee",
    brandColor: "#EE4D2D",
    badgeText: "SH",
    title: "Best SMM Panel for Shopee",
    description:
      "Boost your e-commerce store visibility with shop followers, product likes, and live stream viewers across Southeast Asian markets.",
    ctaText: "Our Shopee Service",
    imageSrc: "/images/platform-facebook.png",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    roman: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    ctaText: "Sign Up Now",
    isPrimary: true,
  },
  {
    roman: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    ctaText: "Check Payment Methods",
  },
  {
    roman: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    ctaText: "Check Our Service",
  },
  {
    roman: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    ctaText: "Sign Up Now",
  },
  {
    roman: "IV",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    ctaText: "Sign Up Now",
  },
];

export const ORBIT_PAYMENT_NODES: OrbitPaymentNode[] = [
  {
    id: "amex",
    name: "American Express",
    shortLabel: "AMEX",
    ring: "inner",
    positionClass: "top-[12%] left-[24%]",
    accentColor: "#2E77BC",
  },
  {
    id: "mastercard",
    name: "Mastercard",
    shortLabel: "MC",
    ring: "inner",
    positionClass: "top-[12%] right-[24%]",
    accentColor: "#EB001B",
  },
  {
    id: "npsb",
    name: "NPSB",
    shortLabel: "NPSB",
    ring: "middle",
    positionClass: "top-[28%] left-1/2 -translate-x-1/2",
    accentColor: "#E11D48",
  },
  {
    id: "bkash",
    name: "bKash",
    shortLabel: "bKash",
    ring: "middle",
    positionClass: "top-[48%] left-[35%]",
    accentColor: "#E2136E",
  },
  {
    id: "nagad",
    name: "Nagad",
    shortLabel: "Nagad",
    ring: "middle",
    positionClass: "top-[48%] right-[35%]",
    accentColor: "#F7941D",
  },
  {
    id: "visa",
    name: "VISA",
    shortLabel: "VISA",
    ring: "outer",
    positionClass: "bottom-[22%] left-[15%]",
    accentColor: "#1A1F71",
  },
  {
    id: "upay",
    name: "Upay",
    shortLabel: "upay",
    ring: "outer",
    positionClass: "bottom-[22%] right-[15%]",
    accentColor: "#FFD400",
  },
  {
    id: "unionpay",
    name: "UnionPay",
    shortLabel: "UnionPay",
    ring: "outer",
    positionClass: "bottom-[6%] left-1/2 -translate-x-1/2",
    accentColor: "#007B84",
  },
];

export const KEY_FEATURES_DATA: KeyFeatureItem[] = [
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    iconType: "api",
  },
  {
    id: "mass-order",
    title: "Mass Order",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    iconType: "mass",
  },
  {
    id: "drip-feed",
    title: "Drip Feed System",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    iconType: "drip",
  },
];


export const WHO_CAN_BENEFIT_ITEMS: AccordionItem[] = [
  {
    id: "agencies",
    question: "Digital Marketing Agencies",
    answer:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    id: "ecommerce",
    question: "E-commerce & Local Businesses",
    answer:
      "Build instant brand credibility and customer trust on Facebook, Instagram, and TikTok with consistent page engagement, video views, and social proof that turn visitors into buyers.",
  },
  {
    id: "influencers",
    question: "Influencers & Content Creators",
    answer:
      "Stand out to sponsors and unlock platform monetization milestones faster with natural drip-feed followers, watch hours, and post engagement across every major channel.",
  },
  {
    id: "musicians",
    question: "Musicians & Artists",
    answer:
      "Promote new releases on Spotify, YouTube, and SoundCloud with targeted streams, playlist listeners, and video views to trigger organic algorithmic recommendations.",
  },
  {
    id: "startups",
    question: "Startups & New Brands",
    answer:
      "Overcome the zero-follower hurdle from day one with affordable starter packages starting at $0.01, giving your product launch immediate authority.",
  },
  {
    id: "nonprofits",
    question: "Non-Profits & Event Organisers",
    answer:
      "Maximize awareness for community drives, webinars, and live events with rapid reach amplification across Facebook, LinkedIn, and X.",
  },
];

export const TRUST_BADGES: TrustBadgeItem[] = [
  { id: "google", platform: "Google", rating: 5 },
  { id: "trustpilot", platform: "Trustpilot", rating: 5 },
  { id: "facebook", platform: "Facebook", rating: 5 },
];



export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "zin-min-khant-1",
    name: "Zin Min Khant",
    role: "Business Owner",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatarSrc: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: "emily-1",
    name: "Emily",
    role: "Social Media Influencer",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatarSrc: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: "zin-min-khant-2",
    name: "Zin Min Khant",
    role: "Business Owner",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatarSrc: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: "emily-2",
    name: "Emily",
    role: "Social Media Influencer",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatarSrc: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: "arafat-hossain",
    name: "Arafat Hossain",
    role: "Agency Founder",
    quote:
      "Fast API execution, reliable refill protection, and instant local payment verification make Inforisen easy to rely on for daily client campaigns across multiple platforms.",
    rating: 5,
    avatarSrc: "https://randomuser.me/api/portraits/men/46.jpg",
  },
];
export const COUNTRY_TIMELINE_DATA: CountryItem[] = [
  {
    id: "usa",
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
    flagCode: "US",
  },
  {
    id: "india",
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
    flagCode: "IN",
  },
  {
    id: "bangladesh",
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
    flagCode: "BD",
  },
  {
    id: "uk",
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
    flagCode: "UK",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-an-smm-panel",
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    id: "is-my-account-safe",
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account stays safe because we never ask for your social media password, banking credentials, or private login details. You only provide the public post, profile, or channel link required to deliver the service.",
  },
  {
    id: "how-fast-does-delivery-start",
    question: "How fast does delivery start?",
    answer:
      "Most orders begin processing within 1 minute of placement. Each service description shows its expected start time and delivery speed upfront so you know what to expect before ordering.",
  },
  {
    id: "do-you-offer-refills",
    question: "Do you offer refills?",
    answer:
      "Yes, eligible refill-guaranteed services include refill protection within their stated warranty window. If a drop happens on a qualifying order, you can request a refill directly from your dashboard.",
  },
  {
    id: "can-i-get-a-refund",
    question: "Can I get a refund?",
    answer:
      "Yes. If an order fails to start, completes partially, or encounters an issue, the unused or affected balance is credited back to your panel wallet so you can reuse it on any service.",
  },
  {
    id: "what-is-drip-feed-delivery",
    question: "What is drip feed delivery?",
    answer:
      "Drip feed splits a larger order into smaller automated batches over time rather than sending everything all at once. This helps keep growth paced and steady across your campaign.",
  },
  {
    id: "what-is-the-minimum-order",
    question: "What is the minimum order?",
    answer:
      "Services on the panel start at very low minimums—often from 100 units and starting around $0.01 depending on the service—making it easy to test and scale at your own pace.",
  },
];

export const BLOG_POSTS_DATA: BlogPostItem[] = [
  {
    id: "what-is-smm-panel",
    imageSrc: "/images/brain.png",
    imageAlt: "What is SMM Panel illustration",
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    content:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is an online platform where creators, businesses, and resellers can order social growth services like views, followers, likes, and engagement from one unified dashboard with fast turnaround and wholesale pricing.",
  },
  {
    id: "tiktok-smm-panel-thailand",
    imageSrc: "/images/marketing.png",
    imageAlt: "TikTok SMM Panel Service illustration",
    badge: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    content:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments without overspending, choosing a dependable provider with clear delivery speeds, drip-feed options, and responsive support helps keep your campaigns moving smoothly.",
  },
  {
    id: "facebook-smm-panel-bangladesh",
    imageSrc: "/images/dimond.png",
    imageAlt: "Facebook SMM Panel Service Bangladesh illustration",
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    content:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about finding reliable services, local payment options like bKash and Nagad, transparent refill rules, and practical steps to support page reach and engagement in Bangladesh.",
  },
];
export const PAYSTATION_GATEWAYS: PaymentGatewayItem[] = [
  { id: "ps-visa", name: "VISA", accentColor: "#1A1F71" },
  { id: "ps-mc", name: "Mastercard", accentColor: "#EB001B" },
  { id: "ps-amex", name: "AMERICAN EXPRESS", accentColor: "#2E77BC" },
  { id: "ps-union", name: "UnionPay", accentColor: "#007B84" },
  { id: "ps-bkash", name: "bKash", accentColor: "#E2136E" },
  { id: "ps-nagad", name: "Nagad", accentColor: "#F7941D" },
  { id: "ps-rocket", name: "Rocket", accentColor: "#8C3494" },
  { id: "ps-upay", name: "upay", accentColor: "#FFD400" },
  { id: "ps-ok", name: "ok wallet", accentColor: "#FACC15" },
  { id: "ps-tap", name: "tap", accentColor: "#16A34A" },
  { id: "ps-islamic", name: "Islamic Wallet", accentColor: "#15803D" },
  { id: "ps-cellfin", name: "CellFin", accentColor: "#16A34A" },
  { id: "ps-mtb", name: "MTB", accentColor: "#DC2626" },
  { id: "ps-city", name: "citytouch", accentColor: "#EF4444" },
  { id: "ps-dmoney", name: "Dmoney", accentColor: "#EAB308" },
  { id: "ps-mcash", name: "MCash", accentColor: "#22C55E" },
];

export const EPS_GATEWAYS: PaymentGatewayItem[] = [
  { id: "eps-visa", name: "VISA", accentColor: "#1A1F71" },
  { id: "eps-mc", name: "Mastercard", accentColor: "#EB001B" },
  { id: "eps-amex", name: "AMERICAN EXPRESS", accentColor: "#2E77BC" },
  { id: "eps-npsb", name: "NPSB", accentColor: "#E11D48" },
  { id: "eps-union", name: "UnionPay", accentColor: "#007B84" },
  { id: "eps-rocket", name: "Rocket", accentColor: "#8C3494" },
  { id: "eps-ok", name: "ok wallet", accentColor: "#FACC15" },
  { id: "eps-bkash", name: "bKash", accentColor: "#E2136E" },
  { id: "eps-tap", name: "tap", accentColor: "#16A34A" },
  { id: "eps-meghna", name: "meghna pay", accentColor: "#3B82F6" },
  { id: "eps-nagad", name: "Nagad", accentColor: "#F7941D" },
  { id: "eps-mcash", name: "MCash", accentColor: "#22C55E" },
  { id: "eps-upay", name: "upay", accentColor: "#FFD400" },
  { id: "eps-cellfin", name: "CellFin", accentColor: "#16A34A" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Sign Up", href: "#hero" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "API", href: "#features" },
      { label: "Payment Method", href: "#payments" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video", href: "#how-it-works" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#services" },
      { label: "Youtube SMM Channel", href: "#services" },
      { label: "TikTok SMM Channel", href: "#services" },
      { label: "X(Twitter) SMM Channel", href: "#services" },
      { label: "Telegram SMM Channel", href: "#services" },
      { label: "Spotify SMM Channel", href: "#services" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#countries" },
      { label: "SMM Panel UK", href: "#countries" },
      { label: "SMM Panel India", href: "#countries" },
      { label: "SMM Panel Indonesia", href: "#countries" },
      { label: "SMM Panel Thailand", href: "#countries" },
      { label: "SMM Panel Pakistan", href: "#countries" },
    ],
  },
];
export interface GlowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
}