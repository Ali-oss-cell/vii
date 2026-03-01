import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Blog — Vii Estates | Dubai Real Estate Insights",
  description:
    "Market guides, investment tips, and buyer advice for Dubai and UAE real estate from Vii Estates.",
  openGraph: {
    title: "Blog — Vii Estates",
    description: "Expert insights on Dubai real estate.",
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogPageClient />
      <Footer />
    </>
  );
}
