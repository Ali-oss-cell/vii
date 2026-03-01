"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar, Share2 } from "lucide-react";
import type { BlogPost } from "@/lib/constants";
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

export default function BlogPostClient({ post }: { post: BlogPost }) {
  // Related posts (others in the same category, or just first 2 that aren't this one)
  const related = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <main className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative h-[45vh] md:h-[55vh] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-primary/20" />

        {/* Hero content */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="max-w-4xl mx-auto px-5 md:px-8 pb-10 md:pb-14 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            >
              <span className="inline-block px-3.5 py-1.5 text-xs font-semibold rounded-full bg-white/20 backdrop-blur-md border border-accent/30 text-white shadow-lg mb-4">
                {post.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {post.title}
              </h1>
              <div className="flex items-center gap-5 text-white/70 text-sm">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime} read
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 lg:gap-16">
            {/* Body */}
            <motion.article {...fadeUp(0)} className="space-y-6">
              {post.body.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                  }}
                  className="text-text-muted leading-relaxed text-base md:text-lg"
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.article>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Author */}
              <motion.div
                {...fadeUp(0.1)}
                className="glass-card rounded-2xl p-6"
              >
                <h4 className="text-xs font-semibold tracking-wider uppercase text-accent mb-4">
                  Written by
                </h4>
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {post.author.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      {post.author.role}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Share */}
              <motion.div
                {...fadeUp(0.2)}
                className="glass-card rounded-2xl p-6"
              >
                <h4 className="text-xs font-semibold tracking-wider uppercase text-accent mb-3">
                  Share
                </h4>
                <div className="flex items-center gap-2">
                  {["Twitter", "LinkedIn", "Facebook"].map((platform) => (
                    <button
                      key={platform}
                      className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-text-muted rounded-lg bg-primary/5 hover:bg-primary/10 hover:text-primary transition-colors duration-300 cursor-pointer"
                    >
                      <Share2 className="w-3 h-3" />
                      {platform}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                {...fadeUp(0.3)}
                className="glass-dark rounded-2xl p-6"
              >
                <h4 className="text-white font-serif text-lg font-semibold mb-2">
                  Need guidance?
                </h4>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  Our experts can help you navigate the Dubai property market.
                </p>
                <Link
                  href="/#contact"
                  className="block w-full text-center px-5 py-3 text-sm font-medium text-white bg-accent hover:bg-accent/80 rounded-xl transition-colors duration-300"
                >
                  Talk to an Agent
                </Link>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="py-16 md:py-24 bg-bg-alt">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <motion.div {...fadeUp(0)} className="mb-10">
              <span className="text-sm font-medium text-accent tracking-widest uppercase">
                Keep reading
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mt-3">
                Related articles
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((relPost, i) => (
                <Link key={relPost.id} href={`/blog/${relPost.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.15,
                      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                    }}
                    className="group glass-card rounded-3xl overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={relPost.image}
                        alt={relPost.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {relPost.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {relPost.readTime}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                        {relPost.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed flex-1">
                        {relPost.excerpt}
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
      )}
    </main>
  );
}
