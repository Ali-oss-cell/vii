import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SellPageClient from "./SellPageClient";

export const metadata: Metadata = {
  title: "Sell Property — Vii Estates | Dubai Real Estate",
  description:
    "Sell your Dubai property with Vii Estates. Free valuation, professional marketing, and DLD transfer support.",
};

export default function SellPage() {
  return (
    <>
      <Navbar />
      <SellPageClient />
      <Footer />
    </>
  );
}
