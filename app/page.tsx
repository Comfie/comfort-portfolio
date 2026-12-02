import Nav from "./components/Nav";
import Footer from "./components/Footer";
import HomeMotion from "./components/HomeMotion";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Availability from "./sections/Availability";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <>
      <Nav trackSections />
      <main id="main" tabIndex={-1}>
        <HomeMotion />
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Availability />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
