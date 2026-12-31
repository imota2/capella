import { SiteHeader } from '../components/layout/SiteHeader';
import { HomeSection } from '../sections/Home/HomeSection';
import { IndexSection } from '../sections/Index/IndexSection';
import { ProfileSection } from '../sections/Profile/ProfileSection';
import { ArchiveSection } from '../sections/Archive/ArchiveSection';
import { CapabilitiesSection } from '../sections/Capabilities/CapabilitiesSection';
import { LastPageSection } from '../sections/LastPage/LastPageSection';

export function App() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HomeSection />
        <IndexSection />
        <ProfileSection />
        <ArchiveSection />
        <CapabilitiesSection />
        <LastPageSection />
      </main>
    </>
  );
}
