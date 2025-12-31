import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyMe from "./components/WhyMe";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="container">
      <Hero />
      <About />
      <Services />
      <WhyMe />
      <Projects />
      <Contact />
    </main>
  );
}
