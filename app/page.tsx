import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { RoomsSection } from "@/components/rooms-section";
import { AmenitiesSection } from "@/components/amenities-section";
import { GallerySection } from "@/components/gallery-section";
import { BookingSection } from "@/components/booking-section";
import { ReviewsSection } from "@/components/reviews-section";
import { LocationSection } from "@/components/location-section";
import { ContactSection } from "@/components/contact-section";
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { FloatingButtons } from "@/components/floating-buttons";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <GallerySection />
      <BookingSection />
      <ReviewsSection />
      <LocationSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
