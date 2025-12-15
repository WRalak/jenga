'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/images/marker-icon-2x.png',
  iconUrl: '/leaflet/images/marker-icon.png',
  shadowUrl: '/leaflet/images/marker-shadow.png',
});

interface Property {
  _id: string;
  title: string;
  price: {
    amount: number;
    currency: string;
  };
  location: {
    coordinates: {
      lat: number;
      lng: number;
    };
    city: string;
  };
  media?: Array<{
    url: string;
    isPrimary: boolean;
  }>;
}

interface MapViewProps {
  properties: Property[];
  center?: [number, number];
  zoom?: number;
}

export default function MapView({ properties, center = [-1.286389, 36.817223], zoom = 6 }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize map
    mapRef.current = L.map('map').setView(center, zoom);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapRef.current);

    // Add markers
    markersRef.current = properties.map((property) => {
      const { lat, lng } = property.location.coordinates;
      
      const marker = L.marker([lat, lng])
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
            <p style="color: #2563eb; font-weight: bold; margin-bottom: 5px;">
              $${property.price.amount.toLocaleString()}
            </p>
            <p style="color: #666; margin-bottom: 5px;">
              ${property.location.city}
            </p>
            <a href="/properties/${property._id}" style="color: #2563eb; text-decoration: none;">
              View Details →
            </a>
          </div>
        `);

      return marker;
    });

    // Fit bounds if there are properties
    if (properties.length > 0) {
      const group = new L.FeatureGroup(markersRef.current);
      mapRef.current.fitBounds(group.getBounds().pad(0.1));
    }

    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || properties.length === 0) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    markersRef.current = properties.map((property) => {
      const { lat, lng } = property.location.coordinates;
      
      const marker = L.marker([lat, lng])
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
            <p style="color: #2563eb; font-weight: bold; margin-bottom: 5px;">
              $${property.price.amount.toLocaleString()}
            </p>
            <p style="color: #666; margin-bottom: 5px;">
              ${property.location.city}
            </p>
            <a href="/properties/${property._id}" style="color: #2563eb; text-decoration: none;">
              View Details →
            </a>
          </div>
        `);

      return marker;
    });

    // Fit bounds
    const group = new L.FeatureGroup(markersRef.current);
    mapRef.current.fitBounds(group.getBounds().pad(0.1));
  }, [properties]);

  return <div id="map" className="h-full w-full rounded-lg" />;
}