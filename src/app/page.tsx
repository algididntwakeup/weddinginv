import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import Countdown from "@/components/sections/Countdown";
import EventInfo from "@/components/sections/EventInfo";
import Footer from "@/components/sections/Footer";
import Gallery from "@/components/sections/Gallery";
import Gift from "@/components/sections/Gift";
import Hero from "@/components/sections/Hero";
import LoveStory from "@/components/sections/LoveStory";
import Rsvp from "@/components/sections/Rsvp";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <LoadingScreen />

      <main>
        <Hero />
        <Countdown />
        <LoveStory />
        <Gallery />
        <EventInfo />
        <Gift />
        <Rsvp />
      </main>

      <Footer />
    </>
  );
}
