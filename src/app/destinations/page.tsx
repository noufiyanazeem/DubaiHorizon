"use client";

import { useState, useEffect } from 'react';
import DestinationCard from '@/components/shared/destination-card';
import SearchFilter from '@/components/shared/search-filter';
import { MOCK_DESTINATIONS } from '@/constants';
import type { Destination } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DestinationsPage() {
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFilteredDestinations(MOCK_DESTINATIONS);
      setIsLoading(false);
    }, 500); 
  }, []);

  const handleFilterChange = (newFilteredDestinations: Destination[]) => {
    setFilteredDestinations(newFilteredDestinations);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-headline font-bold text-center mb-8">Explore Dubai</h1>
      
      <SearchFilter destinations={MOCK_DESTINATIONS} onFilterChange={handleFilterChange} />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground text-lg py-10">
          No destinations match your current filters. Try adjusting your search!
        </p>
      )}
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col space-y-3 p-4 border rounded-lg shadow">
      <Skeleton className="h-48 w-full rounded-md" />
      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
      <div className="flex justify-between items-center pt-2">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-8 w-1/4" />
      </div>
    </div>
  )
}
