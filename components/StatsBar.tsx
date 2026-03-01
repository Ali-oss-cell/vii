"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "1,500+", label: "Happy Clients" },
  { value: "200+", label: "Properties" },
];

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="stats-bar flex items-center justify-center gap-8 md:gap-16 py-6 border-y border-gold/20"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="stat-item text-center">
          <p className="font-serif text-2xl md:text-3xl font-bold text-gold">
            {stat.value}
          </p>
          <p className="text-xs md:text-sm text-text-muted font-medium tracking-wide uppercase mt-0.5">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
