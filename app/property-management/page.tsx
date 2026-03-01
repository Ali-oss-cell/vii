import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyManagementPageClient from "./PropertyManagementPageClient";

export const metadata: Metadata = {
  title: "Property Management — Vii Estates | Dubai",
  description:
    "Full-service property management: tenant sourcing, rent collection, maintenance, and DLD-compliant Ejari in Dubai.",
};

export default function PropertyManagementPage() {
  return (
    <>
      <Navbar />
      <PropertyManagementPageClient />
      <Footer />
    </>
  );
}
