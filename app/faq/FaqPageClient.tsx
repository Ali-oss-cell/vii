"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  faqItems,
  faqCategories,
  type FaqItem,
  type FaqCategory,
} from "@/lib/constants";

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

/* ─── Accordion Item ─────────────────────────────────────────── */

function AccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
    >
      <div
        className={cn(
          "glass-card rounded-2xl overflow-hidden transition-all duration-500",
          isOpen
            ? "shadow-lg shadow-accent/8 border-accent/20"
            : "hover:shadow-md hover:shadow-primary/5"
        )}
      >
        {/* Question */}
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
        >
          <div className="flex-1">
            <span className="inline-block px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-accent/10 text-accent mb-2">
              {item.category}
            </span>
            <h3
              className={cn(
                "text-base md:text-lg font-semibold transition-colors duration-300",
                isOpen ? "text-accent" : "text-primary"
              )}
            >
              {item.question}
            </h3>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={cn(
              "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300",
              isOpen ? "bg-accent text-white" : "bg-primary/5 text-primary"
            )}
          >
            <ChevronDown className="w-4.5 h-4.5" />
          </motion.div>
        </button>

        {/* Answer */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="px-6 pb-6 pt-0">
                <div className="h-px bg-gradient-to-r from-accent/20 via-primary/10 to-transparent mb-5" />
                <p className="text-text-muted leading-relaxed text-[15px]">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─── Page ────────────────────────────────────────────────────── */

export default function FaqPageClient() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("All");
  const [search, setSearch] = useState("");

  const filtered = faqItems.filter((item) => {
    const matchCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      search.trim() === "" ||
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main className="min-h-screen bg-bg">
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />

        {/* Animated orbs */}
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

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4"
          >
            Support
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5"
          >
            Frequently asked questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Everything you need to know about buying, selling, and investing in
            Dubai real estate.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex items-center justify-center gap-8 md:gap-12 mt-10"
          >
            {[
              { value: "12+", label: "Questions" },
              { value: "6", label: "Categories" },
              { value: "24/7", label: "Support" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Search + Filters ─────────────────────────────────── */}
      <section className="py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          {/* Search bar */}
          <motion.div {...fadeUp(0)} className="mb-8">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-14 pr-5 py-4 rounded-2xl glass-card text-primary placeholder:text-text-muted/60 text-base focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-300"
              />
            </div>
          </motion.div>

          {/* Category filter pills */}
          <motion.div
            {...fadeUp(0.1)}
            className="flex flex-wrap gap-2 mb-12"
          >
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer",
                  activeCategory === cat
                    ? "bg-accent text-white shadow-lg shadow-accent/20"
                    : "bg-white/60 backdrop-blur-sm text-text-muted hover:bg-white hover:text-primary border border-white/50"
                )}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Accordion list */}
          <div className="space-y-4">
            {filtered.length > 0 ? (
              filtered.map((item, i) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  index={i}
                  isOpen={openId === item.id}
                  onToggle={() =>
                    setOpenId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-text-muted text-lg">
                  No questions match your search.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-3 text-accent text-sm font-medium hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <motion.div
            {...fadeUp(0)}
            className="glass-dark rounded-3xl p-10 md:p-14 text-center"
          >
            <motion.div
              {...fadeUp(0.05)}
              className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-6"
            >
              <MessageCircle className="w-7 h-7 text-accent" />
            </motion.div>
            <motion.h2
              {...fadeUp(0.1)}
              className="font-serif text-2xl md:text-3xl font-semibold text-white mb-4"
            >
              Still have questions?
            </motion.h2>
            <motion.p
              {...fadeUp(0.15)}
              className="text-white/50 leading-relaxed max-w-lg mx-auto mb-8"
            >
              Our team of Dubai real estate experts is here to help. Get
              personalized guidance on your property journey.
            </motion.p>
            <motion.div {...fadeUp(0.2)} className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-accent hover:bg-accent/80 rounded-xl transition-colors duration-300"
              >
                Contact an Agent
              </Link>
              <a
                href="tel:+97144234567"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl transition-all duration-300"
              >
                Call Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
