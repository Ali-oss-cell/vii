"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Maximize, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";
import type { Property } from "@/lib/constants";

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

export default function PropertyPageClient({
  property,
}: {
  property: Property;
}) {
  const heroImage = property.heroImage ?? property.image;
  const hasMap =
    property.lat != null &&
    property.lng != null &&
    typeof property.lat === "number" &&
    typeof property.lng === "number";
  const mapEmbedUrl = hasMap
    ? `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(property.location)}&center=${property.lat},${property.lng}&zoom=15&maptype=roadmap`
    : null;

  return (
    <main className="min-h-screen bg-bg">
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={heroImage}
          alt={property.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/30 to-primary/10" />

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
                  {property.location}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3">
                {property.title}
              </h1>
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                  {property.category}
                </span>
                <span>
                  {property.bedrooms} bed · {property.bathrooms} bath ·{" "}
                  {property.sqft} sq ft
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-12">
            {property.description && (
              <motion.div {...fadeUp(0)}>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-5">
                  About this property
                </h2>
                <p className="text-text-muted leading-relaxed text-base md:text-lg">
                  {property.description}
                </p>
              </motion.div>
            )}

            {property.highlights && property.highlights.length > 0 && (
              <motion.div {...fadeUp(0.1)}>
                <h3 className="font-serif text-xl font-semibold text-primary mb-5">
                  Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.highlights.map((h, i) => (
                    <motion.div
                      key={h}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.15 + i * 0.08,
                      }}
                      className="flex items-center gap-3 glass-card rounded-xl px-4 py-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                      <span className="text-sm text-text font-medium">
                        {h}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {mapEmbedUrl && (
              <motion.div {...fadeUp(0.2)}>
                <h3 className="font-serif text-xl font-semibold text-primary mb-5">
                  Location
                </h3>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-white/50">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map: ${property.title}`}
                  />
                </div>
              </motion.div>
            )}
          </div>

          <div className="space-y-8">
            <motion.div
              {...fadeUp(0.1)}
              className="glass-card rounded-2xl p-6"
            >
              <h4 className="text-sm font-semibold tracking-wider uppercase text-accent mb-4">
                Price
              </h4>
              <p className="text-3xl font-bold text-gold mb-6">
                {property.price}{" "}
                <span className="text-base font-medium text-text-muted">
                  {property.currency}
                </span>
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Bedrooms</span>
                  <span className="text-sm font-bold text-primary">
                    {property.bedrooms}
                  </span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Bathrooms</span>
                  <span className="text-sm font-bold text-primary">
                    {property.bathrooms}
                  </span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Area</span>
                  <span className="text-sm font-bold text-primary">
                    {property.sqft} sq ft
                  </span>
                </div>
                <div className="w-full h-px bg-primary/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Type</span>
                  <span className="text-sm font-bold text-primary">
                    {property.category}
                  </span>
                </div>
              </div>

              <Button variant="primary" size="lg" icon className="w-full">
                Contact Agent
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp(0.2)}
              className="glass-dark rounded-2xl p-6"
            >
              <h4 className="text-white font-serif text-lg font-semibold mb-2">
                Interested?
              </h4>
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                Get more details, schedule a viewing, or discuss payment plans.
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
      </div>
    </main>
  );
}
