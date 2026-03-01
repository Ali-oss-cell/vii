import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OffPlanPageClient from "./OffPlanPageClient";

export const metadata: Metadata = {
  title: "Off-Plan Projects — Vii Estates | Dubai New Developments",
  description:
    "Explore off-plan properties from Emaar, Damac, Sobha, Aldar and more. Payment plans and early pricing in Dubai.",
};

export default function OffPlanPage() {
  return (
    <>
      <Navbar />
      <OffPlanPageClient />
      <Footer />
    </>
  );
}
