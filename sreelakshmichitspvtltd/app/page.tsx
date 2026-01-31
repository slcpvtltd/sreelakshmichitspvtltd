import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Vision from "@/components/vision";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Vision />
      </main>
    </>
  );
}
