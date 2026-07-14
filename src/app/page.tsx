import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Channels from "@/components/Channels";
import Experience from "@/components/Experience";
import Stats from "@/components/Stats";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Channels />
        <Stats />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
