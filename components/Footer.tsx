"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Send, Instagram, Linkedin, Twitter, Facebook, Shield, Award, Trophy } from "lucide-react";
import { footerLinks, socialLinks, footerBadges, partners } from "@/lib/constants";

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: <Instagram className="w-4 h-4" />,
  LinkedIn: <Linkedin className="w-4 h-4" />,
  Twitter: <Twitter className="w-4 h-4" />,
  Facebook: <Facebook className="w-4 h-4" />,
};

const badgeIcons: Record<string, React.ReactNode> = {
  "RERA Registered": <Shield className="w-4 h-4" />,
  "DLD Certified": <Award className="w-4 h-4" />,
  "Award Winning": <Trophy className="w-4 h-4" />,
};

const columnFade = (delay: number) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 md:pt-20 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <motion.div {...columnFade(0)} className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <Image
                src="/Vii Logo.png"
                alt="VII Estates"
                width={120}
                height={36}
                className="h-8 w-auto object-contain"
              />
              <span className="font-semibold text-base tracking-wide text-gold">
                VII ESTATES
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Your door to exceptional real estate in Dubai. We connect
              discerning buyers with world-class properties.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  {socialIcons[social.label]}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div {...columnFade(0.1)}>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white/60 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div {...columnFade(0.2)}>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white/60 mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div {...columnFade(0.3)}>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white/60 mb-5">
              Newsletter
            </h4>
            <p className="text-sm text-white/40 mb-4">
              Get the latest property updates and market insights delivered to
              your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-accent/50 transition-colors"
              />
              <button
                className="shrink-0 w-10 h-10 rounded-xl bg-gold text-primary flex items-center justify-center hover:bg-gold-light/90 transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="py-8 border-b border-white/10 flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {footerBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-3 text-white/70"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                {badgeIcons[badge.label]}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{badge.label}</p>
                <p className="text-xs text-white/50">{badge.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Our Partners */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="py-8 border-b border-white/10"
        >
          <p className="text-center text-xs font-semibold tracking-wider uppercase text-white/50 mb-6">
            Our Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10">
            {partners.map((partner) =>
              partner.logo ? (
                partner.url ? (
                  <a
                    key={partner.name}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-primary rounded"
                    aria-label={`${partner.name} (opens in new tab)`}
                    title={partner.description ?? partner.name}
                  >
                    <Image
                      src={partner.logo}
                      alt=""
                      width={80}
                      height={32}
                      className="h-7 w-auto object-contain"
                    />
                  </a>
                ) : (
                  <div
                    key={partner.name}
                    className="opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                    title={partner.description ?? partner.name}
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={80}
                      height={32}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                )
              ) : null
            )}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Vii Estates. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.support.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
