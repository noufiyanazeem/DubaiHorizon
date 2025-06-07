
"use client";
import type { FC } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Workaround for default Leaflet marker icon paths in Next.js/Webpack environments
// This ensures Leaflet can find its default marker images by pointing to a CDN.
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});


interface MapDisplayProps {
  lat: number;
  lng: number;
  destinationName: string;
  address: string;
}

const MapDisplay: FC<MapDisplayProps> = ({ lat, lng, destinationName, address }) => {
  const position: L.LatLngExpression = [lat, lng]; // Leaflet expects [latitude, longitude]

  return (
    <div className="my-6">
      <h3 className="text-2xl font-headline mb-2">Location</h3>
      <p className="text-muted-foreground mb-4">{address}</p>
      <div style={{ height: '400px', width: '100%' }} className="rounded-lg overflow-hidden shadow-md border">
        <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              <strong className="font-semibold">{destinationName}</strong><br />{address}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default MapDisplay;
