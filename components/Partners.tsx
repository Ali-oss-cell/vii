"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { partners } from "@/lib/constants";

export default function Partners() {
  const ref = useRef<HTMLElement>(null);
  const duplicated = [...partners, ...partners];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".partners-heading", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".partners-heading",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(".partners-glass", {
        scale: 0.92,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".partners-glass",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-12">
        <div className="partners-heading text-center">
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-3">
            Partners
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-semibold text-primary">
            Trusted by Leading Developers
          </h3>
        </div>
      </div>

      {/* Marquee – partner logos in Apple-style glass pill */}
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="partners-glass glass-apple rounded-[2rem] overflow-hidden py-6 md:py-8 relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-white/60 via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-white/60 via-transparent to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee hover:[animation-play-state:paused] items-center">
          {duplicated.map((partner, index) => {
            const content = partner.logo ? (
              <div className="relative w-80 md:w-[22rem] h-24 md:h-32">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain object-center opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  sizes="(max-width: 768px) 320px, 352px"
                />
              </div>
            ) : (
              <span className="text-2xl md:text-4xl font-bold tracking-widest text-text-muted/20 group-hover:text-primary group-hover:scale-105 transition-all duration-500 select-none whitespace-nowrap">
                {partner.name}
              </span>
            );
            const wrapperClass =
              "shrink-0 mx-12 md:mx-20 flex flex-col items-center justify-center group h-32 md:h-40 relative " +
              (partner.url
                ? "cursor-pointer focus-within:outline-none focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 rounded-xl"
                : "");
            return (
              <div key={`${partner.name}-${index}`} className={wrapperClass} title={partner.description ?? partner.name}>
                {partner.url ? (
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center w-full h-full rounded-xl transition-transform duration-300 hover:scale-[1.02] focus:outline-none"
                    aria-label={`Visit ${partner.name} (opens in new tab)`}
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
