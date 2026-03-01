import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TermsPageClient from "./TermsPageClient";

export const metadata: Metadata = {
  title: "Terms of Service — Vii Estates",
  description: "Terms and conditions for using Vii Estates website and services.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <TermsPageClient />
      <Footer />
    </>
  );
}
