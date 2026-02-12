import AlertBar from '@/components/AlertBar';
import Navigation from '@/components/Navigation';
import MobileDrawer from '@/components/MobileDrawer';
import Hero from '@/components/Hero';
import FilterBar from '@/components/FilterBar';
import SectionHeader from '@/components/SectionHeader';
import FeaturedProjects from '@/components/FeaturedProjects';
import InteractiveMap from '@/components/InteractiveMap';
import AllProjects from '@/components/AllProjects';
import LatestUpdates from '@/components/LatestUpdates';
import CTABanner from '@/components/CTABanner';
import ValuesBar from '@/components/ValuesBar';
import Footer from '@/components/Footer';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <AlertBar />
      <Navigation />
      <MobileDrawer />
      <Hero />
      <FilterBar />

      {/* Featured Projects */}
      <ScrollReveal>
        <div style={{ padding: '44px 0' }}>
          <div className="cx">
            <SectionHeader title="Featured Projects" subtitle="Actively seeking community input" link="View all" />
            <FeaturedProjects />
          </div>
        </div>
      </ScrollReveal>

      {/* Map */}
      <ScrollReveal>
        <div style={{ paddingBottom: 44 }}>
          <div className="cx">
            <SectionHeader title="Explore by Location" subtitle="Find projects near you" />
            <InteractiveMap />
          </div>
        </div>
      </ScrollReveal>

      {/* All Projects */}
      <ScrollReveal>
        <div style={{ padding: '44px 0' }}>
          <div className="cx">
            <SectionHeader title="All Projects" subtitle="247 projects across Edina" link="Sort & Filter" />
            <AllProjects />
          </div>
        </div>
      </ScrollReveal>

      {/* Updates */}
      <ScrollReveal>
        <div style={{ padding: '44px 0' }}>
          <div className="cx">
            <SectionHeader title="Latest Updates" subtitle="Recent project news" link="All updates" />
            <LatestUpdates />
          </div>
        </div>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <div style={{ paddingBottom: 44 }}>
          <div className="cx">
            <CTABanner />
          </div>
        </div>
      </ScrollReveal>

      <ValuesBar />
      <Footer />
      <AccessibilityWidget />
    </>
  );
}
