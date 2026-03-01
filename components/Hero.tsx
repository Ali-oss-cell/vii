"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/Button";
import TrustBadges from "@/components/TrustBadges";

const heroImage = "/59777.jpg";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-tagline", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.1 });
      gsap.from(".hero-headline", { y: 60, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
      gsap.from(".hero-description", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.45 });
      gsap.from(".hero-cta", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.6 });
      gsap.from(".hero-image-wrap", { y: 60, opacity: 0, duration: 1, ease: "power3.out", delay: 0.4 });
      gsap.from(".hero-glass-stats", { y: 20, opacity: 0, duration: 0.6, delay: 1.1, ease: "power3.out" });
      gsap.from(".hero-rating", { scale: 0.8, y: 20, opacity: 0, duration: 0.6, delay: 1.3, ease: "power3.out" });

      if (imageWrapRef.current) {
        gsap.to(".hero-image-wrap", {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Background — secondary base + mesh gradient + subtle grid */}
      <div className="absolute inset-0 bg-secondary" />
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 hero-grid" />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-accent/[0.07] blur-[120px]"
        animate={{ scale: [1, 1.15, 1], x: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gold/[0.06] blur-[100px]"
        animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 w-[350px] h-[350px] rounded-full bg-secondary/[0.04] blur-[80px]"
        animate={{ scale: [1, 1.1, 1], x: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Decorative geometric lines */}
      <div className="absolute top-28 right-[10%] w-px h-32 bg-gradient-to-b from-transparent via-accent/10 to-transparent hidden lg:block" />
      <div className="absolute top-40 right-[10%] w-24 h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent hidden lg:block" />
      <div className="absolute bottom-32 left-[8%] w-px h-24 bg-gradient-to-b from-transparent via-gold/15 to-transparent hidden lg:block" />
      <div className="absolute bottom-32 left-[8%] w-20 h-px bg-gradient-to-r from-gold/15 to-transparent hidden lg:block" />

      {/* Corner accent ring */}
      <div className="absolute top-20 right-[5%] w-48 h-48 rounded-full border border-accent/[0.06] hidden xl:block" />
      <div className="absolute top-24 right-[5.5%] w-36 h-36 rounded-full border border-accent/[0.04] hidden xl:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8">
        {/* Hero Content — split layout on desktop: text left, image right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="max-w-xl">
          {/* Tagline */}
          <div className="hero-tagline flex items-center gap-2.5 mb-6">
            <motion.span
              className="w-2 h-2 rounded-full bg-gold"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-sm font-medium text-text-muted tracking-wider uppercase">
              Explore. Discover. Buy.
            </span>
          </div>

          {/* Main Heading — same serif as Spotlight Property */}
          <h1 className="hero-headline font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold leading-[1.05] tracking-tight text-primary mb-6">
            Find your best
            <br />
            <span className="relative inline-block">
              home to living
              <motion.div
                className="absolute -bottom-2 left-0 h-1.5 bg-gold rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "55%" }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              />
            </span>
          </h1>

          {/* Description */}
          <p className="hero-description text-text-muted text-base md:text-lg leading-relaxed max-w-xl mb-8">
            Discover your ideal home with ease. Browse through a curated
            selection of properties, connect with expert agents, and find the
            perfect place to call your own — whether you&apos;re a first-time
            buyer or looking to invest.
          </p>

          {/* CTA */}
          <div className="hero-cta flex flex-col gap-6">
            <Button variant="luxury" size="lg" icon href="#properties">
              Get Started
            </Button>
            <TrustBadges />
          </div>
        </div>

        {/* Hero Image — right side on desktop */}
        <div ref={imageWrapRef} className="hero-image-wrap relative lg:mt-0">
          <div className="relative w-full">
            {/* Main image — parallax-ready */}
            <div className="relative aspect-[2/1] sm:aspect-[2.2/1] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary/8 ring-1 ring-gold/10">
              <Image
                src={heroImage}
                alt="Luxury real estate in Dubai"
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />

              {/* Gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />

              {/* Glass overlay stats */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="hero-glass-stats glass-card rounded-2xl p-4 sm:p-5 flex items-center justify-between max-w-2xl">
                  <div className="flex items-center gap-4 sm:gap-8">
                    <div>
                      <p className="text-[10px] sm:text-xs text-text-muted font-medium">
                        Properties
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-primary">
                        200+
                      </p>
                    </div>
                    <div className="w-px h-8 sm:h-10 bg-primary/10" />
                    <div>
                      <p className="text-[10px] sm:text-xs text-text-muted font-medium">
                        Happy Clients
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-primary">
                        1,500+
                      </p>
                    </div>
                    <div className="w-px h-8 sm:h-10 bg-primary/10" />
                    <div>
                      <p className="text-[10px] sm:text-xs text-text-muted font-medium">
                        Years Experience
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-primary">
                        12+
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating rating card — top right of image */}
            <div className="hero-rating absolute top-4 right-4 md:top-6 md:right-6 glass-card rounded-2xl px-5 py-3 shadow-xl hidden sm:block border border-gold/20">
              <div className="flex items-center gap-2">
                <p className="text-xs text-text-muted">Rated</p>
                <p className="text-base font-bold text-gold">4.9</p>
                <p className="text-xs text-text-muted">/ 5.0</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
