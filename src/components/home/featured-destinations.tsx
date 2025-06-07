"use client";
import { MOCK_DESTINATIONS } from '@/constants';
import DestinationCard from '@/components/shared/destination-card';

export default function FeaturedDestinations() {
  // Select a few destinations to feature, e.g., the first 3
  const featured = MOCK_DESTINATIONS.slice(0, 3);

  return (
    <section className="py-12">
      <h2 className="text-3xl font-headline font-semibold text-center mb-8">Featured Destinations</h2>
      {featured.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
         <p className="text-center text-muted-foreground">No featured destinations available at the moment.</p>
      )}
    </section>
  );
}
