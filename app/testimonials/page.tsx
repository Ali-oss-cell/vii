import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimonialsPageClient from "./TestimonialsPageClient";

export const metadata: Metadata = {
  title: "Testimonials — Vii Estates | What Our Clients Say",
  description:
    "Read what our clients say about buying property in Dubai with Vii Estates. Real stories from investors, homeowners, and first-time buyers.",
  openGraph: {
    title: "Testimonials — Vii Estates",
    description:
      "Hear from 1,500+ happy clients who found their dream property with us.",
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <TestimonialsPageClient />
      <Footer />
    </>
  );
}
