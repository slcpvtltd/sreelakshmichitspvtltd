import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Vision from "@/components/vision";
import WhyUs from "@/components/Whyus";
import Footer from "@/components/Footer";
import MalayalamBanner from "@/components/malayalambanner";
import WhyChits from "@/components/whychits";
import OurPromise from "@/components/ourpromise";
import OurTeam from "@/components/ourteam";
import JoinUs from "@/components/joinus";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-20">
        <Hero />
        <Vision />
        <WhyUs />
        <MalayalamBanner />
        <WhyChits />
        <OurPromise />
        <OurTeam />
        <JoinUs />
        <Footer />
      </main>
    </>
  );
}
