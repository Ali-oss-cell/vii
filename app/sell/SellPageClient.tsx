"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";
import { sellPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function SellPageClient() {
  const { hero, steps } = sellPage;
  return (
    <main className="min-h-screen bg-bg">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.h2 {...fadeUp(0)} className="font-serif text-2xl md:text-3xl font-semibold text-primary text-center mb-14">
            Our selling process
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-3xl p-8 pr-14 relative"
              >
                <span className="absolute top-6 right-6 w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-sm font-semibold text-gold tabular-nums leading-none shrink-0">
                  {i + 1}
                </span>
                <h3 className="font-serif text-lg font-semibold text-primary mb-2 pr-1">{step.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp(0.3)} className="mt-16 text-center">
            <Link href="/#contact">
              <Button>Request a free valuation</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
