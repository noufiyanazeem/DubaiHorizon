import HeroSection from '@/components/home/hero-section';
import FeaturedDestinations from '@/components/home/featured-destinations';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <div className="container mx-auto px-4">
        <FeaturedDestinations />
      </div>
    </div>
  );
}
