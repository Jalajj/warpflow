import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import Results from "@/components/sections/Results";
import WhyWarpFlow from "@/components/sections/WhyWarpFlow";
import TechStack from "@/components/sections/TechStack";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <HowItWorks />
      <Pricing />
      <Results />
      <WhyWarpFlow />
      <TechStack />
      <Footer />
    </main>
  );
}
