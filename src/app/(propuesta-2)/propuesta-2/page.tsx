import { RevealObserver } from "@/components/RevealObserver";
import { About } from "@/components/propuesta-2/About";
import { Contact } from "@/components/propuesta-2/Contact";
import { Faq } from "@/components/propuesta-2/Faq";
import { Footer } from "@/components/propuesta-2/Footer";
import { Header } from "@/components/propuesta-2/Header";
import { Hero } from "@/components/propuesta-2/Hero";
import { Portada } from "@/components/propuesta-2/Portada";
import { Services } from "@/components/propuesta-2/Services";
import { WhatsAppFloat } from "@/components/propuesta-2/WhatsAppFloat";

export default function PropuestaDos() {
  return (
    <>
      <Portada />
      <div id="sitio">
        <Header />
        <main id="contenido" tabIndex={-1} className="outline-none">
          <Hero />
          <Services />
          <About />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
      <RevealObserver />
    </>
  );
}
