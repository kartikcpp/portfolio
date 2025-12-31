import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyMe from "./components/WhyMe";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="container">
      {/* Header / Hero Area */}
      <div style={{ gridRow: '1' }}>
        <Hero compact={true} />
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Left Col: The File (About & Why Me) */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <About compact={true} />
          <WhyMe compact={true} />
        </div>

        {/* Center Col: The Powers (Services) */}
        <div className="panel">
          <Services compact={true} />
        </div>

        {/* Right Col: The Mission (Projects & Links) */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Projects compact={true} />
          <Contact compact={true} />
        </div>
      </div>
    </main>
  );
}
