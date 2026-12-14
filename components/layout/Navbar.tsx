"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Logo from "../ui/logo";
import Button from "../ui/Button";
import { servicesData } from "@/lib/services-data";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Podcast", href: "/podcast" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 transition-all duration-300">
        {/* Main Navigation Bar */}
        <div
          className={`transition-all duration-500 ${
            isScrolled
              ? "bg-bg-primary/80 border-b border-accent-cyan-dim/20 backdrop-blur-md shadow-glow-inset py-3"
              : "bg-transparent border-b border-transparent py-4 sm:py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <Logo width={190} height={60} />

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.href}
                          className={`relative font-sans text-sm font-semibold tracking-wider transition-colors duration-300 uppercase inline-flex items-center gap-1 ${
                            isActive ? "text-[#00B8D4]" : "text-[#FFFFFF]/80 hover:text-[#00F0FF]"
                          }`}
                        >
                          {item.label}
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${servicesOpen ? "rotate-180 text-[#00F0FF]" : ""}`}
                          />
                          <span
                            className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-[#00B8D4] to-[#00F0FF] transition-all duration-300 rounded-full ${
                              isActive ? "w-full shadow-[0_0_10px_rgba(0,240,255,0.4)]" : "w-0"
                            }`}
                          />
                        </Link>
                      </div>

                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full pt-3 w-64 z-50"
                          >
                            <div className="rounded-xl border border-accent-cyan-dim/30 bg-[#030A12]/95 backdrop-blur-xl p-2 shadow-[0_12px_35px_rgba(0,184,212,0.2)]">
                              {servicesData.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services#${service.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase text-white/80 hover:text-[#00F0FF] hover:bg-[#00B8D4]/10 transition-colors group"
                                >
                                  <span>{service.shortLabel}</span>
                                  <ArrowRight
                                    size={12}
                                    className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#00F0FF]"
                                  />
                                </Link>
                              ))}
                              <div className="mt-1 pt-1 border-t border-white/10">
                                <Link
                                  href="/services"
                                  onClick={() => setServicesOpen(false)}
                                  className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[11px] font-bold tracking-widest uppercase text-[#00B8D4] hover:text-[#00F0FF] transition-colors"
                                >
                                  <span>View All Services</span>
                                  <ArrowRight size={12} />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative font-sans text-sm font-semibold tracking-wider transition-colors duration-300 uppercase ${
                      isActive ? "text-[#00B8D4]" : "text-[#FFFFFF]/80 hover:text-[#00F0FF]"
                    }`}
                  >
                    {item.label}
                    {/* Underline grow effect */}
                    <span
                      className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-[#00B8D4] to-[#00F0FF] transition-all duration-300 rounded-full ${
                        isActive ? "w-full shadow-[0_0_10px_rgba(0,240,255,0.4)]" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Contact Button CTA */}
            <div className="hidden md:block">
              <Button href="/contact" size="sm" variant="glow">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#FFFFFF] hover:text-[#00B8D4] transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#030A12]/95 backdrop-blur-lg z-30 md:hidden flex flex-col justify-center px-8 overflow-y-auto py-24"
          >
            <div className="absolute top-24 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-accent-cyan-dim/20" />
            <nav className="flex flex-col gap-6 text-center">
              {navItems.map((item, index) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex flex-col items-center"
                    >
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={item.href}
                          className={`text-2xl font-display font-bold tracking-widest uppercase ${
                            isActive ? "text-[#00B8D4]" : "text-[#FFFFFF] hover:text-[#00B8D4]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-label="Toggle Services List"
                          className="p-1 text-white/70 hover:text-[#00F0FF] transition-colors"
                        >
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-[#00F0FF]" : ""}`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden mt-3 flex flex-col gap-2"
                          >
                            {servicesData.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services#${service.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="text-sm font-semibold tracking-wider uppercase text-white/70 hover:text-[#00F0FF] py-1"
                              >
                                {service.shortLabel}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.href}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className={`text-2xl font-display font-bold tracking-widest uppercase ${
                        isActive ? "text-[#00B8D4]" : "text-[#FFFFFF] hover:text-[#00B8D4]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile CTA */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: navItems.length * 0.1, duration: 0.4 }}
                className="mt-4 flex justify-center"
              >
                <Button href="/contact" variant="glow" className="w-full max-w-xs">
                  Get Started
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
