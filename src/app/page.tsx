import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Destinations from "@/components/Destinations";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <Hero />

        <ScrollReveal direction="up" delay={0.1}>
          <About />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <Services />
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.1}>
          <Process />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <Destinations />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.15}>
          <Testimonials />
        </ScrollReveal>

        <CTABanner />

        <ScrollReveal direction="up" delay={0.1}>
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
