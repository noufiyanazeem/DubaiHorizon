"use client";
import type { FC } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

interface MapDisplayProps {
  lat: number;
  lng: number;
  destinationName: string;
  address: string;
}

const MapDisplay: FC<MapDisplayProps> = ({ lat, lng, destinationName, address }) => {
  const position = { lat, lng };
  // Ensure this environment variable is set in your .env.local file for development
  // and in your hosting environment for production.
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="text-destructive p-4 bg-destructive/10 rounded-lg border border-destructive/30 my-4">
        <h4 className="font-semibold">Google Maps API Key Missing</h4>
        <p className="text-sm">The Google Maps API Key is not configured. Please set the <code className="bg-muted px-1 py-0.5 rounded-sm">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> environment variable to display the map.</p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div className="my-6">
        <h3 className="text-2xl font-headline mb-2">Location</h3>
        <p className="text-muted-foreground mb-4">{address}</p>
        <div style={{ height: '400px', width: '100%' }} className="rounded-lg overflow-hidden shadow-md border">
          <Map 
            center={position} 
            zoom={14} 
            mapId="dubai_map_theme_1" // Unique mapId
            gestureHandling={'greedy'} // Allows better map interaction
            disableDefaultUI={true}
          >
            <AdvancedMarker position={position} title={destinationName} />
          </Map>
        </div>
      </div>
    </APIProvider>
  );
};

export default MapDisplay;
