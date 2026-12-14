export interface ServiceItem {
  slug: string;
  icon: "target" | "share2" | "globe" | "palette" | "bot" | "video" | "scissors";
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  features: string[];
  gradient: string;
  border: string;
  glow: string;
  iconColor: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "meta-ads",
    icon: "target",
    title: "Meta Ads",
    shortLabel: "Meta Ads",
    tagline: "Precision-targeted campaigns that convert.",
    description:
      "We engineer data-driven Meta advertising campaigns across Facebook and Instagram that reach the right audience at the right moment. From creative strategy to pixel tracking, we own every layer of your paid funnel.",
    features: [
      "Custom audience & lookalike targeting",
      "A/B tested ad creatives",
      "Retargeting funnels",
      "Full-funnel ROAS optimization",
    ],
    gradient: "from-[#00B8D4]/20 to-[#00F0FF]/5",
    border: "border-[#00B8D4]/30",
    glow: "hover:shadow-[0_0_40px_rgba(0,184,212,0.2)]",
    iconColor: "text-[#00B8D4]",
  },
  {
    slug: "social-media-marketing",
    icon: "share2",
    title: "Social Media Marketing",
    shortLabel: "Social Media Marketing",
    tagline: "Build a brand that the internet talks about.",
    description:
      "We take your brand presence from invisible to unavoidable. Our social media managers craft scroll-stopping content, manage your community, and turn followers into loyal customers — organically and at scale.",
    features: [
      "Monthly content calendars",
      "Platform-native content strategy",
      "Community management & engagement",
      "Analytics & monthly reporting",
    ],
    gradient: "from-[#00F0FF]/20 to-[#00B8D4]/5",
    border: "border-[#00F0FF]/30",
    glow: "hover:shadow-[0_0_40px_rgba(0,240,255,0.2)]",
    iconColor: "text-[#00F0FF]",
  },
  {
    slug: "website-development",
    icon: "globe",
    title: "Website Development",
    shortLabel: "Website Development",
    tagline: "Your digital HQ — fast, beautiful, and built to convert.",
    description:
      "We design and develop modern, high-performance websites that generate leads, build credibility, and scale with your business. From landing pages to full eCommerce platforms.",
    features: [
      "Custom UI/UX design",
      "Next.js & React development",
      "SEO-optimized architecture",
      "CMS integration & eCommerce",
    ],
    gradient: "from-[#a78bfa]/20 to-[#00F0FF]/5",
    border: "border-[#a78bfa]/30",
    glow: "hover:shadow-[0_0_40px_rgba(167,139,250,0.2)]",
    iconColor: "text-[#a78bfa]",
  },
  {
    slug: "graphic-designing",
    icon: "palette",
    title: "Graphic Designing",
    shortLabel: "Graphic Designing",
    tagline: "Visuals that stop the scroll and sell the story.",
    description:
      "Great design is the silent salesperson that never sleeps. Our designers craft brand identities, social visuals, ad creatives, and packaging that communicate your value instantly — and memorably.",
    features: [
      "Brand identity & logo design",
      "Social media templates & creatives",
      "Ad banners & marketing collateral",
      "Packaging & print design",
    ],
    gradient: "from-[#f472b6]/20 to-[#a78bfa]/5",
    border: "border-[#f472b6]/30",
    glow: "hover:shadow-[0_0_40px_rgba(244,114,182,0.2)]",
    iconColor: "text-[#f472b6]",
  },
  {
    slug: "ai-content-automation",
    icon: "bot",
    title: "AI Content & Automation",
    shortLabel: "AI Content & Automation",
    tagline: "Scale your output without scaling your team.",
    description:
      "We harness the power of AI to create content at speed and automate repetitive marketing workflows — email sequences, chatbots, content pipelines — so you can focus on what matters most.",
    features: [
      "AI-powered copywriting & scripting",
      "Automated content pipelines",
      "Chatbot & lead nurturing flows",
      "AI video & image generation",
    ],
    gradient: "from-[#34d399]/20 to-[#00F0FF]/5",
    border: "border-[#34d399]/30",
    glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.2)]",
    iconColor: "text-[#34d399]",
  },
  {
    slug: "ugc-ads-creation",
    icon: "video",
    title: "UGC Ads Creation",
    shortLabel: "UGC Ads Creation",
    tagline: "Authentic content that audiences trust and share.",
    description:
      "User-Generated Content ads perform because they feel real. We produce high-converting UGC-style videos built to dominate TikTok, Reels, and Facebook feeds with native content that converts.",
    features: [
      "UGC script writing",
      "On-camera & voiceover talent",
      "Native-format ad production",
      "Hook testing & iteration",
    ],
    gradient: "from-[#fb923c]/20 to-[#f472b6]/5",
    border: "border-[#fb923c]/30",
    glow: "hover:shadow-[0_0_40px_rgba(251,146,60,0.2)]",
    iconColor: "text-[#fb923c]",
  },
  {
    slug: "video-editing",
    icon: "scissors",
    title: "Professional Video Editing",
    shortLabel: "Video Editing",
    tagline: "Raw footage transformed into viral-ready content.",
    description:
      "Our editors craft narratives that hold attention and drive action. From social short-form reels to long-form brand films, we deliver polished, high-energy video content engineered to go viral.",
    features: [
      "Short-form Reels & TikTok editing",
      "Color grading & sound design",
      "Motion graphics & subtitles",
      "Long-form YouTube & brand video",
    ],
    gradient: "from-[#facc15]/20 to-[#fb923c]/5",
    border: "border-[#facc15]/30",
    glow: "hover:shadow-[0_0_40px_rgba(250,204,21,0.2)]",
    iconColor: "text-[#facc15]",
  },
];

