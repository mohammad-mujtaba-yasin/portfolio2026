import { Navbar, NavItem } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsShelfSection } from './components/CredentialsShelfSection';
import { PlaySection } from './components/PlaySection';
import { ContactSection } from './components/ContactSection';
import { useActiveSection } from './hooks/useActiveSection';

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'service', label: 'SKILLS' },
  { id: 'project', label: 'PROJECT' },
  { id: 'credentials', label: 'CREDENTIALS' },
  { id: 'contact', label: 'CONTACT' },
];

const TRACKED_SECTIONS = ['home', 'about', 'service', 'project', 'credentials', 'contact'];

export default function App() {
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar items={NAV_ITEMS} activeId={activeSection} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <CredentialsShelfSection />
        <PlaySection />
        <ContactSection />
      </main>
    </>
  );
}
