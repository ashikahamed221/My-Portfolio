
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero"
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <main>
      <Navbar  />
      <Hero />
      <About />
      <Skills />
      <Projects />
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
