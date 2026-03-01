"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { popularAreas } from "@/lib/constants";

export default function PopularAreas() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".popular-area-card", {
        y: 60,
        opacity: 0,
        scale: 0.95,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="areas" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Locations"
          title="Popular Areas"
          subtitle="Explore the most sought-after neighborhoods in the UAE. Each area offers a unique lifestyle experience."
        />
      </div>

      {/* Horizontal Scroll Carousel */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

        <div className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-5 md:px-8 pb-4">
          {/* Left spacer */}
          <div className="shrink-0 w-[calc((100vw-1280px)/2)] hidden xl:block" />

          {popularAreas.map((area, index) => {
            const slug = area.name.toLowerCase().replace(/\s+/g, "-");
            return (
              <motion.div
                key={area.name}
                whileHover={{ y: -8 }}
                className="popular-area-card snap-start shrink-0 w-[300px] md:w-[340px]"
              >
                <Link href={`/area/${slug}`}>
                  <div className="group relative h-[420px] rounded-3xl overflow-hidden cursor-pointer shadow-lg shadow-primary/5 hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 ring-1 ring-gold/5 hover:ring-gold/20">
                    {/* Background image */}
                    <Image
                      src={area.image}
                      alt={area.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="320px"
                    />

                    {/* Lighter gradient overlay — gold tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gold/5 via-transparent to-transparent opacity-60" />

                    {/* Glass info card — compact */}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <div className="glass-card rounded-xl p-4 transition-all duration-300 group-hover:bg-white/85 group-hover:scale-[1.02]">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-base font-semibold text-primary mb-0.5">
                              {area.name}
                            </h3>
                            <p className="text-xs text-text-muted">
                              {area.tagline}
                            </p>
                            <p className="text-[11px] text-gold font-medium mt-1.5">
                              {area.properties} properties
                            </p>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-all duration-300 group-hover:rotate-[-45deg] shrink-0">
                            <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* Right spacer */}
          <div className="shrink-0 w-[calc((100vw-1280px)/2)] hidden xl:block" />
        </div>
      </div>
    </section>
  );
}
