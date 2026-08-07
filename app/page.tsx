import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Pricing from "../components/Pricing";
import About from "../components/About";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWhatsapp from "../components/FloatingWhatsapp";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <Pricing />
       <About />
        <FAQ />
        <Contact />
        <Footer />
        <FloatingWhatsapp />
    </>
  );
}