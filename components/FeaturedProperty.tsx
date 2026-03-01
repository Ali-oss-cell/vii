"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProperty } from "@/lib/constants";

export default function FeaturedProperty() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".featured-property-card", {
        y: 60,
        opacity: 0,
        scale: 0.98,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-property-card",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(".featured-stat", {
        y: 25,
        opacity: 0,
        stagger: 0.1,
        delay: 0.3,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-property-card",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="featured" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Featured"
          title="Spotlight Property"
          subtitle="Handpicked for its exceptional design, location, and investment potential."
        />

        <div className="featured-property-card grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden glass-card-luxury group border border-gold/10">
          {/* Image Area */}
          <div className="relative aspect-[4/3] lg:aspect-auto min-h-[320px] lg:min-h-[480px] bg-secondary/10 overflow-hidden">
            <Image
              src={featuredProperty.image}
              alt={featuredProperty.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            {/* Image gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />

            {/* Status Badge */}
            <div className="absolute top-6 left-6">
              <span className="px-4 py-1.5 text-xs font-semibold text-primary bg-gold/90 backdrop-blur-md border border-gold-light/50 rounded-full shadow-lg shadow-gold/20">
                {featuredProperty.status}
              </span>
            </div>
          </div>

          {/* Details Area */}
          <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              {/* Location */}
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-gold" />
                <span className="text-sm text-text-muted font-medium">
                  {featuredProperty.location}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-4">
                {featuredProperty.name}
              </h3>

              {/* Description */}
              <p className="text-text-muted leading-relaxed mb-8">
                {featuredProperty.description}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  {
                    icon: Bed,
                    value: featuredProperty.bedrooms,
                    label: "Bedrooms",
                  },
                  {
                    icon: Bath,
                    value: featuredProperty.bathrooms,
                    label: "Bathrooms",
                  },
                  {
                    icon: Maximize,
                    value: featuredProperty.sqft,
                    label: "Sq. Ft.",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="featured-stat glass rounded-2xl p-4 text-center bg-bg-alt/50 hover:bg-bg-alt/80 transition-colors duration-300"
                  >
                    <stat.icon className="w-5 h-5 text-gold mx-auto mb-2" />
                    <p className="text-lg font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-xs text-text-muted mb-1">Starting from</p>
                <p className="font-serif text-2xl md:text-3xl font-bold text-gold">
                  {featuredProperty.price}{" "}
                  <span className="text-sm font-medium text-text-muted">
                    {featuredProperty.currency}
                  </span>
                </p>
              </div>
              <Button variant="luxury" icon>
                View Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
