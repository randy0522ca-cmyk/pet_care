import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Location } from "@/components/Location";
import { Prices } from "@/components/Prices";
import { Process } from "@/components/Process";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { StatsStrip } from "@/components/StatsStrip";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <HeroCarousel />
        <StatsStrip />
        <Services />
        <Prices />
        <Process />
        <Reviews />
        <Location />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
