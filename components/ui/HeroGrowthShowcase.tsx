"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Video,
  Target,
  Mic,
  Zap,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface PillarItem {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  statLabel: string;
  statValue: string;
  ctaLabel: string;
  ctaHref: string;
  icon: React.ReactNode;
}

const pillars: PillarItem[] = [
  {
    id: "hooks",
    tabLabel: "3-Second Hooks",
    eyebrow: "Short-Form Video System",
    title: "Built to Stop the Scroll in 3 Seconds",
    description:
      "We script, shoot, and edit high-retention Reels, TikToks, and YouTube Shorts engineered around visual pattern interrupts and Urdu-English hooks.",
    deliverables: [
      "Hook-first scripting & angle testing",
      "Burned-in Urdu/English captions",
      "9:16 native edits for Reels, Shorts & TikTok",
    ],
    statLabel: "Focus Window",
    statValue: "0–3 Sec",
    ctaLabel: "Read Hook Blueprint",
    ctaHref: "/blog/how-to-structure-3-second-hook-tiktok-reels-pakistan",
    icon: <Video size={20} className="text-[#00F0FF]" />,
  },
  {
    id: "flywheel",
    tabLabel: "Paid + Organic",
    eyebrow: "Full-Funnel Acquisition",
    title: "Turn Views Into Measurable Inquiries",
    description:
      "Views alone don't pay the bills. We pair buyer-focused organic content with Meta & TikTok ad funnels optimized for WhatsApp inquiries, leads, and orders.",
    deliverables: [
      "Buyer-intent content over empty vanity views",
      "Meta & TikTok Spark Ads creative testing",
      "Weekly tracking on saves, DMs & cost per lead",
    ],
    statLabel: "Primary Metric",
    statValue: "Cost / Lead",
    ctaLabel: "Explore Our Services",
    ctaHref: "/services",
    icon: <Target size={20} className="text-[#00F0FF]" />,
  },
  {
    id: "podcast",
    tabLabel: "Podcast Engine",
    eyebrow: "1 Shoot → 15 Assets",
    title: "One Podcast Session, Three Weeks of Content",
    description:
      "From a lean one-camera 4K studio setup to 15 ready-to-publish assets — full episode, vertical clips, carousels, quote graphics, and blog takeaways.",
    deliverables: [
      "One-camera 4K production & clean lapel audio",
      "5 captioned vertical clips + 1 launch teaser",
      "Quote graphics, carousels & newsletter recap",
    ],
    statLabel: "Output Per Shoot",
    statValue: "15 Pieces",
    ctaLabel: "See Podcast Setup",
    ctaHref: "/podcast",
    icon: <Mic size={20} className="text-[#00F0FF]" />,
  },
  {
    id: "trends",
    tabLabel: "24-Hr Trends",
    eyebrow: "Rapid Cultural Relevance",
    title: "Trend-Ready Content in Under 24 Hours",
    description:
      "Trends expire in 48 hours. With pre-approved brand voice guardrails and fast mobile workflows, we take brands from trend discovery to published in a day.",
    deliverables: [
      "Daily local & global trend vetting",
      "Brand-safe angle & origin verification",
      "Same-day mobile shoot & CapCut turnaround",
    ],
    statLabel: "Turnaround",
    statValue: "< 24 Hours",
    ctaLabel: "Read 24-Hr Playbook",
    ctaHref: "/blog/how-we-planned-content-around-trending-topic-under-24-hours",
    icon: <Zap size={20} className="text-[#00F0FF]" />,
  },
];

export default function HeroGrowthShowcase() {
  const [activeId, setActiveId] = useState<string>(pillars[0].id);
  const active = pillars.find((p) => p.id === activeId) ?? pillars[0];

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 px-2 sm:px-0 text-left">
      <div className="relative rounded-2xl border border-accent-cyan-dim/25 bg-bg-secondary/40 backdrop-blur-xl p-5 sm:p-8 shadow-[0_0_50px_rgba(0, 184, 212,0.12)] overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#00B8D4]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header + Interactive Tabs */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00F0FF]">
            <Sparkles size={14} />
            <span>The Viral Growth Engine</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {pillars.map((pillar) => {
              const isSelected = pillar.id === active.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_15px_rgba(0, 240, 255,0.2)]"
                      : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/25"
                  }`}
                >
                  {pillar.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pillar Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50">
                {active.icon}
                <span>{active.eyebrow}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                {active.title}
              </h3>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
                {active.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {active.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-white/80 leading-snug"
                  >
                    <CheckCircle2 size={14} className="text-[#00F0FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-accent-cyan-dim/20 bg-bg-primary/50 p-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/45 block mb-1">
                  {active.statLabel}
                </span>
                <div className="font-display text-3xl sm:text-4xl font-black text-[#00F0FF] drop-shadow-[0_0_15px_rgba(0, 240, 255,0.3)]">
                  {active.statValue}
                </div>
              </div>

              <Link
                href={active.ctaHref}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-bold uppercase tracking-widest hover:bg-[#00F0FF] hover:text-[#030A12] transition-all"
              >
                {active.ctaLabel}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

