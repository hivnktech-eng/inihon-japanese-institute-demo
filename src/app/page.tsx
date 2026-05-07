import Hero from "../sections/Hero";
import About from "../sections/About";
import Courses from "../sections/Courses";
import Process from "../sections/Process";
import Testimonials from "../sections/Testimonials";
import Team from "../sections/Team";
import Gallery from "../sections/Gallery";
import FAQ from "../sections/FAQ";
import Contact from "../sections/Contact";
import CTA from "../sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Courses />
      <Process />
      <Testimonials />
      <Team />
      <Gallery />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
