
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero"
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import WorkExperience from "@/components/sections/WorkExperience";

export default function Home() {
  return (
    <main>
      <Navbar  />
      <Hero />
      <About />
      <Skills />
      <WorkExperience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
      {/* <section
        id="home"
        className="flex min-h-screen items-center justify-center"
      >
        <h1 className="text-5xl font-bold">
          ASHIK AHAMED
        </h1>
      </section> */}
    </main>
  );
}
