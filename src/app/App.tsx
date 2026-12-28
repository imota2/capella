import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { HomeSection } from '../sections/Home/HomeSection';
import { IdentitySection } from '../sections/Identity/IdentitySection';
import { ProjectsSection } from '../sections/Projects/ProjectsSection';
import { CapabilitiesSection } from '../sections/Capabilities/CapabilitiesSection';
import { ContactSection } from '../sections/Contact/ContactSection';

export function App() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HomeSection />
        <IdentitySection />
        <ProjectsSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
