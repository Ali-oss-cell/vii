import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { activeListings } from "@/lib/constants";
import PropertyPageClient from "./PropertyPageClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return activeListings.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = activeListings.find((p) => String(p.id) === id);
  if (!property) return {};

  return {
    title: `${property.title} — Vii Estates | ${property.location}`,
    description:
      property.description ??
      `${property.bedrooms} bed, ${property.bathrooms} bath · ${property.sqft} sq ft · ${property.price} ${property.currency}`,
    openGraph: {
      title: `${property.title} — Vii Estates`,
      description: property.location,
      images: [property.heroImage ?? property.image],
    },
  };
}

function PropertyJsonLd({ id }: { id: string }) {
  const property = activeListings.find((p) => String(p.id) === id);
  if (!property) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description:
      property.description ??
      `${property.bedrooms} bed, ${property.bathrooms} bath property in ${property.location}`,
    url: `https://viiestates.com/property/${property.id}`,
    image: property.heroImage ?? property.image,
    offers: {
      "@type": "Offer",
      price: property.price.replace(/,/g, ""),
      priceCurrency: property.currency,
      availability: "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
      addressCountry: "AE",
    },
    numberOfRooms: property.bedrooms,
    numberOfBathroomsTotal: property.bathrooms,
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.sqft.replace(/,/g, ""),
      unitCode: "FTK",
    },
    ...(property.lat && property.lng
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: property.lat,
            longitude: property.lng,
          },
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = activeListings.find((p) => String(p.id) === id);
  if (!property) notFound();

  return (
    <>
      <PropertyJsonLd id={id} />
      <Navbar />
      <PropertyPageClient property={property} />
      <Footer />
    </>
  );
}
