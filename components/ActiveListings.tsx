"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  activeListings,
  listingCategories,
  type ListingCategory,
  type Property,
} from "@/lib/constants";

function PropertyCard({
  property,
  featured = false,
  index = 0,
}: {
  property: Property;
  featured?: boolean;
  index?: number;
}) {
  return (
    <Link
      href={`/property/${property.id}`}
      className={cn(
        "block min-h-0",
        featured && "lg:col-span-2 lg:row-span-2"
      )}
    >
      <motion.div
        layout
        className={cn(
          "listing-card group glass-card rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-gold/10 hover:-translate-y-1 h-full flex flex-col",
          featured
            ? "border border-gold/20 hover:border-gold/40"
            : "border border-transparent hover:border-gold/10"
        )}
      >
        {/* Image — featured card has larger image on lg (bento) */}
        <div
          className={cn(
            "relative overflow-hidden flex-shrink-0",
            featured ? "h-64 lg:h-80" : "h-48"
          )}
        >
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />

          {/* Image gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Category Badge — glass style */}
          <div className="absolute top-4 left-4">
            <span
              className={cn(
                "px-3.5 py-1.5 text-xs font-semibold rounded-full",
                "bg-white/20 backdrop-blur-md border text-white shadow-lg",
                property.category === "Off Plan"
                  ? "border-accent/30 shadow-accent/20"
                  : property.category === "Ready"
                  ? "border-emerald-400/30 shadow-emerald-400/20"
                  : "border-gold/30 shadow-gold/20"
              )}
            >
              {property.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={cn("p-5", featured && "lg:p-7")}>
          {/* Location */}
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs text-text-muted font-medium">
              {property.location}
            </span>
          </div>

          {/* Title */}
          <h3
            className={cn(
              "font-serif font-semibold text-primary mb-3 group-hover:text-gold transition-colors duration-300",
              featured ? "text-xl lg:text-2xl" : "text-lg"
            )}
          >
            {property.title}
          </h3>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-text-muted/60" />
              <span className="text-sm text-text-muted">
                {property.bedrooms}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-text-muted/60" />
              <span className="text-sm text-text-muted">
                {property.bathrooms}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize className="w-4 h-4 text-text-muted/60" />
              <span className="text-sm text-text-muted">
                {property.sqft} ft²
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <p className="font-serif text-lg font-bold text-gold">
              {property.price}{" "}
              <span className="text-xs font-medium text-text-muted">
                {property.currency}
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function ActiveListings() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<ListingCategory>("All");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".listing-card", {
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const filtered =
    activeCategory === "All"
      ? activeListings
      : activeListings.filter((p) => p.category === activeCategory);

  return (
    <section id="properties" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Listings"
          title="Active Properties"
          subtitle="Browse our latest collection of premium properties across the UAE."
        />

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex gap-1 p-1.5 rounded-full bg-white/60 backdrop-blur border border-white/50 shadow-sm">
            {listingCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 cursor-pointer",
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-gold-light hover:text-primary"
                    : "text-text-muted hover:text-primary hover:bg-white/60"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div ref={gridRef} className="listing-grid">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                featured={index === 0}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
