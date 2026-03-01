"use client";

import { motion } from "framer-motion";
import { Shield, Award } from "lucide-react";

const badges = [
  { icon: Shield, label: "RERA Registered", desc: "Licensed & Regulated" },
  { icon: Award, label: "DLD Certified", desc: "Trusted Partner" },
];

export default function TrustBadges() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex items-center gap-6 flex-wrap"
    >
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-2.5 text-text-muted"
        >
          <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
            <badge.icon className="w-4 h-4 text-gold" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">{badge.label}</p>
            <p className="text-xs text-text-muted">{badge.desc}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
