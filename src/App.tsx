import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {SectionMarquee} from './components/SectionMarquee';
import {ExperienceSection} from './components/ExperienceSection';
import {ProjectsSection} from './components/ProjectsSection';
import {TechStackSection} from './components/TechStackSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-clay text-bone">
        <Navbar />
        <main>
          <HeroSection />
          <SectionMarquee />
          <div className="bg-bone">
            <ExperienceSection />
          </div>
          <ProjectsSection />
          <div className="bg-bone">
            <TechStackSection />
          </div>
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
