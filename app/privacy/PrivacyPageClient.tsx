"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { privacyPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function PrivacyPageClient() {
  const { title, lastUpdated, sections } = privacyPage;
  return (
    <main className="min-h-screen bg-bg">
      <PageHero
        eyebrow="Legal"
        title={title}
        subtitle={`Last updated: ${lastUpdated}. We respect your privacy and are committed to protecting your data.`}
      />
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="space-y-12">
            {sections.map((section, i) => (
              <motion.article key={section.title} {...fadeUp(i * 0.08)}>
                <h2 className="font-serif text-xl font-semibold text-primary mb-3">{section.title}</h2>
                <p className="text-text-muted leading-relaxed">{section.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
