"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { navLinks } from "@/lib/constants";

function isLinkActive(href: string, pathname: string, hash: string): boolean {
  // Hash links (e.g. /#properties): active when pathname matches and hash matches
  if (href.startsWith("/#")) {
    const linkHash = href.slice(1); // "#properties"
    return pathname === "/" && (hash === linkHash || hash === linkHash.slice(1));
  }
  if (href === "/") return pathname === "/" && !hash;
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setHash(window.location.hash);
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl"
    >
      <nav
        className={cn(
          "flex items-center justify-between px-3 py-2 rounded-full transition-all duration-500",
          scrolled
            ? "glass-dark shadow-2xl shadow-primary/10"
            : "glass-dark"
        )}
      >
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 px-3 shrink-0"
          aria-label="VII Estates – Home"
        >
          <Image
            src="/Vii Logo.png"
            alt="VII Estates"
            width={120}
            height={36}
            className="h-8 w-auto object-contain"
            priority
          />
        </a>

        {/* Back button – in bar on all non-home pages */}
        {pathname !== "/" && (
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-all duration-300 shrink-0"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-0.5 bg-white/5 rounded-full p-1">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href, pathname, hash);
            return (
              <a
                key={link.label}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
                  active
                    ? "text-gold bg-gold/10 border border-gold/20"
                    : "text-white/50 hover:text-white/80"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-3 px-2">
          <span className="text-white/50 text-sm font-medium">ENG</span>
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-medium text-primary bg-gold border border-gold-light/50 rounded-full hover:bg-gold-light/90 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-3 p-5 rounded-3xl glass-dark lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href, pathname, hash);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300",
                      active
                        ? "text-white bg-white/10"
                        : "text-white/50 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-white/50 text-sm">ENG</span>
              <a
                href="#contact"
                className="px-5 py-2 text-sm font-medium text-primary bg-gold border border-gold-light/50 rounded-full hover:bg-gold-light/90 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
