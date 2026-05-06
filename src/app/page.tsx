import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CertBanner from "@/components/CertBanner";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CertBanner />
      <Reveal>
        <About />
      </Reveal>
      <Reveal delay={0.08}>
        <Products />
      </Reveal>
      <Reveal delay={0.16}>
        <Services />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal delay={0.08}>
        <HowItWorks />
      </Reveal>
      <Reveal delay={0.16}>
        <WhyUs />
      </Reveal>
      <Reveal delay={0.35}>
        <FAQ />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <Reveal>
        <Footer />
      </Reveal>
    </main>
  );
}
