import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';
import ScrollProgress from '@/components/Layout/ScrollProgress';
import CustomCursor from '@/components/Layout/CustomCursor';
import LoadingScreen from '@/components/Layout/LoadingScreen';
import AnimatedBackground from '@/components/Layout/AnimatedBackground';

import Hero from '@/components/Sections/Hero';
import About from '@/components/Sections/About';
import Experience from '@/components/Sections/Experience';
import Education from '@/components/Sections/Education';
import Projects from '@/components/Sections/Projects';
import Skills from '@/components/Sections/Skills';
import Certificates from '@/components/Sections/Certificates';
import Achievements from '@/components/Sections/Achievements';
import Contact from '@/components/Sections/Contact';

export default function App() {
  return (
    <>
      {/* Global overlays */}
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Experience />
        <div className="section-divider" />
        <Education />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Certificates />
        <div className="section-divider" />
        <Achievements />
        <div className="section-divider" />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
