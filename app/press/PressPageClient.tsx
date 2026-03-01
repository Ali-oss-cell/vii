"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";
import { pressPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function PressPageClient() {
  const { hero, intro, contact } = pressPage;
  return (
    <main className="min-h-screen bg-bg">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <motion.p {...fadeUp(0)} className="text-text-muted text-lg leading-relaxed mb-12">
            {intro}
          </motion.p>
          <motion.div {...fadeUp(0.1)} className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={`mailto:${contact}`}
              className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-light transition-colors"
            >
              <Mail className="w-5 h-5" />
              {contact}
            </a>
            <Link href="/#contact">
              <Button variant="outline">Contact us</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
