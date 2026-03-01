"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { blogPosts } from "@/lib/constants";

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

export default function BlogPageClient() {
  const [hero, ...rest] = blogPosts;

  return (
    <main className="min-h-screen bg-bg">
      {/* Hero */}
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
            Blog
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5"
          >
            Market insights & guides
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Investment tips, area guides, and buyer advice from our real estate
            experts.
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      {hero && (
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <motion.div {...fadeUp(0)} className="mb-10">
              <span className="text-sm font-medium text-accent tracking-widest uppercase">
                Latest
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3">
                Featured article
              </h2>
            </motion.div>

            <Link href={`/blog/${hero.slug}`}>
              <motion.div
                {...fadeUp(0.1)}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden glass-card cursor-pointer hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden">
                  <Image
                    src={hero.image}
                    alt={hero.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                  <div className="absolute top-5 left-5">
                    <span className="px-3.5 py-1.5 text-xs font-semibold rounded-full bg-white/20 backdrop-blur-md border border-accent/30 text-white shadow-lg">
                      {hero.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {hero.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {hero.readTime} read
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                    {hero.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed mb-6">
                    {hero.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-accent text-sm font-medium">
                    Read article
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16 md:py-24 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div {...fadeUp(0)} className="mb-14 text-center">
            <span className="text-sm font-medium text-accent tracking-widest uppercase">
              All articles
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mt-3">
              More from our blog
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.25, 0.46, 0.45, 0.94] as [
                      number,
                      number,
                      number,
                      number,
                    ],
                  }}
                  className="group glass-card rounded-3xl overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 backdrop-blur-md border border-accent/30 text-white shadow-lg">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-accent text-sm font-medium mt-4">
                      Read more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
