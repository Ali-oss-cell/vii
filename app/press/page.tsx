import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PressPageClient from "./PressPageClient";

export const metadata: Metadata = {
  title: "Press & Media — Vii Estates",
  description:
    "Media enquiries, press releases, and expert commentary on Dubai real estate from Vii Estates.",
};

export default function PressPage() {
  return (
    <>
      <Navbar />
      <PressPageClient />
      <Footer />
    </>
  );
}
