import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamPageClient from "./TeamPageClient";

export const metadata: Metadata = {
  title: "Our Team — Vii Estates | Dubai Real Estate",
  description:
    "Meet the experienced advisors and experts behind Vii Estates. RERA-licensed professionals for your Dubai property journey.",
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <TeamPageClient />
      <Footer />
    </>
  );
}
