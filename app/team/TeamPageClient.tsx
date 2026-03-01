"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";
import { teamPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function TeamPageClient() {
  const { hero, intro, members } = teamPage;
  return (
    <main className="min-h-screen bg-bg">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.p {...fadeUp(0)} className="max-w-2xl text-text-muted text-lg leading-relaxed mb-16">
            {intro}
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-3xl p-8"
              >
                <h3 className="font-serif text-xl font-semibold text-primary mb-1">{member.name}</h3>
                <p className="text-sm text-gold font-medium mb-3">{member.role}</p>
                <p className="text-text-muted text-sm leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp(0.3)} className="mt-16 text-center">
            <Link href="/#contact">
              <Button>Get in touch</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
