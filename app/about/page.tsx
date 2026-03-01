import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPageClient from "./AboutPageClient";
import { aboutPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us — Vii Estates | Luxury Real Estate Dubai",
  description:
    "Your trusted partner in Dubai real estate. Discover our story, mission, and commitment to excellence in off-plan and ready properties across the UAE.",
  openGraph: {
    title: "About Us — Vii Estates",
    description: "We connect discerning buyers with exceptional properties in Dubai.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutPageClient content={aboutPage} />
      <Footer />
    </>
  );
}
