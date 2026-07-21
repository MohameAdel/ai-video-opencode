import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";

// Defer loading heavy below-the-fold components
const SocialProof = dynamic(() => import("@/components/sections/SocialProof").then(mod => mod.SocialProof));
const ClientFeedback = dynamic(() => import("@/components/sections/ClientFeedback").then(mod => mod.ClientFeedback));
const GrowthSolutions = dynamic(() => import("@/components/sections/GrowthSolutions").then(mod => mod.GrowthSolutions));
const PricingSection = dynamic(() => import("@/components/ui/pricing-section"));
const AIExperience = dynamic(() => import("@/components/sections/AIExperience").then(mod => mod.AIExperience));
const Styles = dynamic(() => import("@/components/sections/Styles").then(mod => mod.Styles));
const Performance = dynamic(() => import("@/components/sections/Performance").then(mod => mod.Performance));
const FAQs = dynamic(() => import("@/components/sections/FAQs").then(mod => mod.FAQs));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then(mod => mod.Testimonials));
const Footer = dynamic(() => import("@/components/layout/Footer").then(mod => mod.Footer));

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SocialProof />
      <ClientFeedback />
      <GrowthSolutions />
      <PricingSection />
      <AIExperience />
      <Styles />
      <Performance />
      <FAQs />
      <Testimonials />
      <Footer />
    </>
  );
}
