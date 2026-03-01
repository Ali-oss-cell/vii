"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "featured", label: "Featured" },
  { id: "areas", label: "Areas" },
  { id: "properties", label: "Properties" },
  { id: "contact", label: "Contact" },
];

export default function ScrollIndicator() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mounted, setMounted] = useState(false);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveId(id),
          onEnterBack: () => setActiveId(id),
        });
        if (st) triggersRef.current.push(st);
      });
    }, 200);
    return () => {
      clearTimeout(t);
      triggersRef.current.forEach((st) => st.kill());
      triggersRef.current = [];
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const content = (
    <div
      className="fixed top-1/2 z-[60] -translate-y-1/2 hidden lg:flex flex-col items-end gap-5"
      style={{ right: "1.5rem", left: "auto" }}
      aria-label="Scroll position"
    >
      {/* Vertical rail */}
      <div
        className="absolute top-0 bottom-0 right-[7px] w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent"
        aria-hidden
      />
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="group relative flex items-center justify-end gap-4 text-right"
            aria-label={`Go to ${label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={cn(
                "text-xs font-medium tracking-wide transition-all duration-300 w-20 text-right",
                isActive
                  ? "opacity-100 text-gold"
                  : "opacity-0 group-hover:opacity-70 text-primary"
              )}
            >
              {label}
            </span>
            <motion.span
              layout
              className="block rounded-full transition-colors duration-300 cursor-pointer shrink-0"
              style={{
                width: isActive ? 40 : 20,
                height: 4,
                backgroundColor: isActive ? "var(--color-gold)" : "var(--color-text-muted)",
                boxShadow: isActive ? "0 0 12px rgba(201, 169, 110, 0.4)" : "none",
              }}
              whileHover={{
                width: 40,
                backgroundColor: "var(--color-gold)",
                boxShadow: "0 0 12px rgba(201, 169, 110, 0.4)",
              }}
            />
          </button>
        );
      })}
    </div>
  );

  if (!mounted || typeof document === "undefined") return null;
  return createPortal(content, document.body);
}
