"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import { careersPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function CareersPageClient() {
  const { hero, intro, benefits, cta } = careersPage;
  return (
    <main className="min-h-screen bg-bg">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <motion.p {...fadeUp(0)} className="text-text-muted text-lg leading-relaxed mb-12">
            {intro}
          </motion.p>
          <motion.h2 {...fadeUp(0.1)} className="font-serif text-2xl font-semibold text-primary mb-6">
            What we offer
          </motion.h2>
          <ul className="space-y-4 mb-12">
            {benefits.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                className="flex items-center gap-3 text-text-muted"
              >
                <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-gold" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>
          <motion.div {...fadeUp(0.2)} className="p-6 rounded-2xl bg-bg-alt border border-primary/5">
            <p className="text-sm text-text-muted mb-2">How to apply</p>
            <p className="text-primary font-medium">{cta}</p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
