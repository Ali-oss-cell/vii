"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Star, Handshake } from "lucide-react";
import Button from "@/components/ui/Button";
import { aboutPage } from "@/lib/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" as const },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

const valueIcons: Record<string, React.ReactNode> = {
  shield: <Shield className="w-6 h-6" />,
  star: <Star className="w-6 h-6" />,
  handshake: <Handshake className="w-6 h-6" />,
};

export default function AboutPageClient({
  content,
}: {
  content: typeof aboutPage;
}) {
  const { hero, story, mission, values, stats } = content;

  return (
    <main className="min-h-screen bg-bg">
      {/* Hero — same style as Blog / Testimonials: dark top, no image */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />

        <motion.div
          className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-gold/10 blur-[80px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4"
          >
            About Vii Estates
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5"
          >
            {hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            {hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Story — text only, no image */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div {...fadeUp(0)} className="max-w-3xl">
            <span className="text-sm font-medium text-accent tracking-widest uppercase">
              Who we are
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3 mb-8">
              {story.title}
            </h2>
            <div className="space-y-6">
              {story.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-text-muted leading-relaxed text-base md:text-lg"
                >
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div
            {...fadeUp(0)}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-6">
              {mission.title}
            </h2>
            <p className="text-lg md:text-xl text-text-muted leading-relaxed">
              {mission.text}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <span className="text-sm font-medium text-accent tracking-widest uppercase">
              What we stand for
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3">
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94] as [
                    number,
                    number,
                    number,
                    number,
                  ],
                }}
                className="glass-card rounded-3xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                  {valueIcons[item.icon] ?? valueIcons.star}
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </p>
                <p className="text-sm md:text-base text-white/70 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-dark rounded-3xl p-10 md:p-14 lg:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white mb-4">
                Ready to find your perfect property?
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-8">
                Our experts are here to guide you through the best off-plan and
                ready options in Dubai and the UAE.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/#properties">
                  <Button variant="primary" size="lg" icon>
                    View Properties
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
