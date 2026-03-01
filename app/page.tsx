import Navbar from "@/components/Navbar";
import ScrollIndicator from "@/components/ScrollIndicator";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import FeaturedProperty from "@/components/FeaturedProperty";
import InquiryPrompt from "@/components/InquiryPrompt";
import PopularAreas from "@/components/PopularAreas";
import ActiveListings from "@/components/ActiveListings";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero />
            <StatsBar />
            <FeaturedProperty />
            <InquiryPrompt />
            <PopularAreas />
            <ActiveListings />
            <Partners />
            <Footer />
          </main>
        </div>
      </div>
      {/* After smooth-wrapper so it paints on top; z-[60] keeps it above wrapper */}
      <ScrollIndicator />
    </>
  );
}
