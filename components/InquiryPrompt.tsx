"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

export default function InquiryPrompt() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".inquiry-prompt", {
        y: 50,
        opacity: 0,
        scale: 0.97,
        filter: "blur(6px)",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".inquiry-prompt",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="inquiry-prompt relative overflow-hidden rounded-3xl glass-dark p-10 md:p-14 lg:p-16">
          {/* Animated background decorations */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold/10 blur-3xl"
            animate={{ scale: [1, 1.15, 1], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5 max-w-xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="shrink-0 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <MessageCircle className="w-6 h-6 text-gold" />
              </motion.div>
              <div>
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-xl md:text-2xl font-serif font-semibold text-white mb-2"
                >
                  Got questions? Let&apos;s talk.
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-white/50 leading-relaxed"
                >
                  Our expert agents are ready to help you find the perfect
                  property. Schedule a free consultation today.
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <Button variant="luxury" size="lg" icon className="shrink-0">
                Contact an Agent
              </Button>
              <motion.a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-gold/20 border border-gold/30 items-center justify-center cursor-pointer hover:bg-gold/30 transition-colors"
              >
                <Phone className="w-5 h-5 text-gold" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
