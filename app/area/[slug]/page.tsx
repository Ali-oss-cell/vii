import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { popularAreas, activeListings } from "@/lib/constants";
import AreaPageClient from "./AreaPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return popularAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = popularAreas.find((a) => a.slug === slug);
  if (!area) return {};

  return {
    title: `${area.name} — Vii Estates | Luxury Properties`,
    description: area.description,
    openGraph: {
      title: `${area.name} — Vii Estates`,
      description: area.tagline,
      images: [area.heroImage],
    },
  };
}

function AreaJsonLd({ slug }: { slug: string }) {
  const area = popularAreas.find((a) => a.slug === slug);
  if (!area) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: area.name,
    description: area.description,
    url: `https://viiestates.com/area/${area.slug}`,
    image: area.heroImage,
    geo: {
      "@type": "GeoCoordinates",
      latitude: area.lat,
      longitude: area.lng,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: area.name,
      addressCountry: "AE",
    },
    containedInPlace: {
      "@type": "City",
      name: "Dubai",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function AreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = popularAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  // Filter listings that roughly match this area (mock: just pick 3)
  const areaListings = activeListings.slice(0, 3);

  return (
    <>
      <AreaJsonLd slug={slug} />
      <Navbar />
      <AreaPageClient area={area} listings={areaListings} />
      <Footer />
    </>
  );
}
