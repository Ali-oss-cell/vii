import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqPageClient from "./FaqPageClient";

export const metadata: Metadata = {
  title: "FAQ — Vii Estates | Your Questions Answered",
  description:
    "Find answers to frequently asked questions about buying, selling, and investing in Dubai real estate with Vii Estates.",
};

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <FaqPageClient />
      <Footer />
    </>
  );
}
