"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Mail, Phone, X, CheckCircle2, ArrowRight } from "lucide-react";
import Logo from "../ui/logo";
import { servicesData, type ServiceItem } from "@/lib/services-data";

const footerLinks = [
  {
    title: "Agency",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "The Viral Podcast PK", href: "/podcast" },
      { label: "Insights & Guides", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Legal & Trust",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function Footer() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedService]);
  const socialLinks = [
    {
      icon: (
        <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
      href: "https://www.youtube.com/@TheViralPodcastPk/videos",
      label: "YouTube",
    },
    {
      icon: (
        <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      href: "https://www.facebook.com/theviralmarketingpk/",
      label: "Facebook",
    },
    {
      icon: (
        <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: "https://www.instagram.com/viralmarketingpk/",
      label: "Instagram",
    },
    {
      icon: (
        <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      ),
      href: "https://wa.me/923114941631",
      label: "WhatsApp",
    },
  ];

  return (
    <footer className="relative border-t border-accent-cyan-dim/10 bg-bg-primary py-16 overflow-hidden">
      {/* Decorative background grid and glow */}
      <div className="absolute inset-0 bg-circuit-grid opacity-30 pointer-events-none" />
      <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Logo & Narrative */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Logo width={210} height={70} />
            <p className="text-sm text-[#FFFFFF]/60 max-w-sm mt-1 leading-relaxed">
              We help businesses in Pakistan and worldwide grow their brand online through social media marketing, content creation, and digital advertising.
            </p>

            {/* Direct Agency Credentials & Address */}
            <div className="space-y-1.5 text-xs text-white/50 pt-2 border-t border-white/5">
              <p className="flex items-center gap-2">
                <MapPin size={13} className="text-[#00F0FF] shrink-0" />
                Plot C/10/C, Street 7, Badar Commercial Phase 5, DHA, Karachi, PK
              </p>
              <p className="flex items-center gap-2">
                <Mail size={13} className="text-[#00F0FF] shrink-0" />
                info@viralmarketingsolution.com
              </p>
              <p className="flex items-center gap-2">
                <Phone size={13} className="text-[#00F0FF] shrink-0" />
                +92 311 4941631
              </p>
            </div>

            {/* Social Icons with rotate-in glow */}
            <div className="flex gap-4 mt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-bg-secondary border border-accent-cyan-dim/20 flex items-center justify-center text-[#FFFFFF]/80 hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all duration-300 shadow-glow/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links Columns */}
          {footerLinks.slice(0, 1).map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-4">
              <h3 className="font-display text-sm font-bold tracking-widest text-accent-cyan uppercase">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#FFFFFF]/75 hover:text-[#00F0FF] hover:pl-1 transition-all duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Services Column (opens detail popup) */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-bold tracking-widest text-accent-cyan uppercase">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-left text-sm text-[#FFFFFF]/75 hover:text-[#00F0FF] hover:pl-1 transition-all duration-300 cursor-pointer"
                  >
                    {service.shortLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {footerLinks.slice(1).map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-4">
              <h3 className="font-display text-sm font-bold tracking-widest text-accent-cyan uppercase">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#FFFFFF]/75 hover:text-[#00F0FF] hover:pl-1 transition-all duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="pt-8 border-t border-accent-cyan-dim/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#FFFFFF]/40 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Viral Marketing Solution. All rights reserved.
          </p>
          <p className="text-xs text-[#FFFFFF]/40 text-center sm:text-right">
            Crafted for high-growth brands in Pakistan & worldwide.
          </p>
        </div>
      </div>

      {/* Footer Service Detail Popup */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-accent-cyan-dim/35 bg-[#071624] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.2)] text-left"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 p-2 rounded-lg text-white/50 hover:text-[#00F0FF] hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#00F0FF] mb-2">
                Service Overview
              </span>
              <h4 className="font-display text-2xl font-black uppercase text-white mb-1 pr-8">
                {selectedService.title}
              </h4>
              <p className="text-sm font-semibold text-[#00B8D4] mb-4">
                {selectedService.tagline}
              </p>
              <p className="text-sm text-white/75 leading-relaxed mb-5">
                {selectedService.description}
              </p>

              <div className="space-y-2 mb-6">
                {selectedService.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85">
                    <CheckCircle2 size={15} className="text-[#00F0FF] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  onClick={() => setSelectedService(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#00B8D4] bg-gradient-to-r from-[#00B8D4] to-[#008B9E] text-white text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all"
                >
                  Book This Service
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href={`/services#${selectedService.slug}`}
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#00B8D4]/40 text-[#00F0FF] text-xs font-bold uppercase tracking-widest hover:bg-[#00B8D4]/10 transition-all"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
