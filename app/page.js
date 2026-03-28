import Header from "../components/Header";
import Hero from "../components/Hero";
import Presentation from "../components/Presentation";
import Services from "../components/Services";
import Experience from "../components/Experience";
import Gallery from "../components/Gallery";
import MorphoDiagnostic from "../components/MorphoDiagnostic";
import Footer from "../components/Footer";
import FloatingCTA from "../components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Presentation />
      <Services />
      <Experience />
      <Gallery />
      <MorphoDiagnostic />
      <Footer />
      <FloatingCTA />
    </>
  );
}
