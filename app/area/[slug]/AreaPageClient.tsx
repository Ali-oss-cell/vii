"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Building2,
  Bed,
  Bath,
  Maximize,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Area, Property } from "@/lib/constants";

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

function PropertyCard({
  property,
  index,
}: {
  property: Property;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
      className="group glass-card rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-primary/8 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden h-52">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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

      <div className="p-5">
        <div className="flex items-center gap-1.5 mb-2">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs text-text-muted font-medium">
            {property.location}
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold text-primary mb-3 group-hover:text-secondary transition-colors duration-300">
          {property.title}
        </h3>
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
        <p className="text-lg font-bold text-gold">
          {property.price}{" "}
          <span className="text-xs font-medium text-text-muted">
            {property.currency}
          </span>
        </p>
      </div>
    </motion.div>
  );
}

export default function AreaPageClient({
  area,
  listings,
}: {
  area: Area;
  listings: Property[];
}) {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(area.name)}&center=${area.lat},${area.lng}&zoom=14&maptype=roadmap`;

  return (
    <main className="min-h-screen bg-bg">
      {/* ── Hero Banner ─────────────────────────────────────────── */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={area.heroImage}
          alt={area.name}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/30 to-primary/10" />

        {/* Hero content */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="max-w-7xl mx-auto px-5 md:px-8 pb-10 md:pb-14 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94] as [
                  number,
                  number,
                  number,
                  number,
                ],
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-gold" />
                <span className="text-white/60 text-sm font-medium">
                  {area.tagline}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3">
                {area.name}
              </h1>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-accent" />
                <span className="text-white/70 text-sm">
                  {area.properties} properties available
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Content ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — Info */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <motion.div {...fadeUp(0)}>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-5">
                About {area.name}
              </h2>
              <p className="text-text-muted leading-relaxed text-base md:text-lg">
                {area.description}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div {...fadeUp(0.1)}>
              <h3 className="font-serif text-xl font-semibold text-primary mb-5">
                Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {area.highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                    className="flex items-center gap-3 glass-card rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm text-text font-medium">{h}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Google Map */}
            <motion.div {...fadeUp(0.2)}>
              <h3 className="font-serif text-xl font-semibold text-primary mb-5">
                Location
              </h3>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-white/50">
                <iframe
                  src={mapUrl}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${area.name}`}
                />
              </div>
            </motion.div>
          </div>

          {/* Right — Sidebar */}
          <div className="space-y-8">
            {/* Quick stats */}
            <motion.div
              {...fadeUp(0.1)}
              className="glass-card rounded-2xl p-6"
            >
              <h4 className="text-sm font-semibold tracking-wider uppercase text-accent mb-4">
                Area Snapshot
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">
                    Total Properties
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {area.properties}
                  </span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Starting From</span>
                  <span className="text-sm font-bold text-gold">
                    1,850,000 AED
                  </span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Average Yield</span>
                  <span className="text-sm font-bold text-primary">7.2%</span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Type</span>
                  <span className="text-sm font-bold text-primary">
                    Villa & Apartments
                  </span>
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              {...fadeUp(0.2)}
              className="glass-dark rounded-2xl p-6"
            >
              <h4 className="text-white font-serif text-lg font-semibold mb-2">
                Interested in {area.name}?
              </h4>
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                Get expert advice and exclusive listings for this area.
              </p>
              <Link
                href="/#contact"
                className="block w-full text-center px-5 py-3 text-sm font-medium text-white bg-accent hover:bg-accent/80 rounded-xl transition-colors duration-300"
              >
                Talk to an Agent
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── Listings in this Area ──────────────────────────────── */}
        <motion.div {...fadeUp(0)} className="mt-20">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-8">
            Properties in {area.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {listings.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
