"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/cn";
import { testimonials, type Testimonial } from "@/lib/constants";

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

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "w-4 h-4",
            i < count
              ? "fill-gold text-gold"
              : "fill-transparent text-text-muted/30"
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
  large = false,
}: {
  testimonial: Testimonial;
  index: number;
  large?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
      className={cn(
        "glass-card rounded-3xl p-7 md:p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
        large && "md:col-span-2"
      )}
    >
      {/* Quote icon */}
      <div className="mb-5">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
          <Quote className="w-5 h-5 text-accent" />
        </div>
        <p
          className={cn(
            "text-text leading-relaxed",
            large ? "text-base md:text-lg" : "text-sm md:text-base"
          )}
        >
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      {/* Author + Rating */}
      <div className="flex items-center justify-between mt-6 pt-5 border-t border-primary/5">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              className="object-cover"
              sizes="44px"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">
              {testimonial.name}
            </p>
            <p className="text-xs text-text-muted">
              {testimonial.role} · {testimonial.location}
            </p>
          </div>
        </div>
        <Stars count={testimonial.rating} />
      </div>
    </motion.div>
  );
}

export default function TestimonialsPageClient() {
  const featured = testimonials.filter((t) => t.featured);
  const regular = testimonials.filter((t) => !t.featured);

  return (
    <main className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />

        {/* Decorative orbs */}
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
            Testimonials
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5"
          >
            What our clients say
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Real stories from investors, homeowners, and first-time buyers who
            found their perfect property with Vii Estates.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex items-center justify-center gap-8 md:gap-14 mt-10"
          >
            {[
              { value: "4.9", label: "Average Rating" },
              { value: "1,500+", label: "Happy Clients" },
              { value: "98%", label: "Recommend Us" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-gold">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-white/50 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div {...fadeUp(0)} className="mb-14">
            <span className="text-sm font-medium text-accent tracking-widest uppercase">
              Featured
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3">
              Stories that stand out
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((t, i) => (
              <TestimonialCard
                key={t.id}
                testimonial={t}
                index={i}
                large
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="py-16 md:py-24 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div {...fadeUp(0)} className="mb-14 text-center">
            <span className="text-sm font-medium text-accent tracking-widest uppercase">
              More reviews
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3">
              Hear from more clients
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regular.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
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
                Ready to start your journey?
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-8">
                Join 1,500+ happy clients who found their dream property with
                Vii Estates.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/#properties"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-accent hover:bg-accent/80 rounded-full transition-colors duration-300"
                >
                  View Properties
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
