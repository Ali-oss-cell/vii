import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CareersPageClient from "./CareersPageClient";

export const metadata: Metadata = {
  title: "Careers — Vii Estates | Join Our Team",
  description:
    "Join Vii Estates. Competitive commissions, RERA support, and a culture built on integrity and excellence in Dubai real estate.",
};

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <CareersPageClient />
      <Footer />
    </>
  );
}
