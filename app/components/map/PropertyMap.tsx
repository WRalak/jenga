'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface PropertyMapProps {
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  zoom?: number;
}

export default function PropertyMap({ coordinates, address, zoom = 15 }: PropertyMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize map
    mapRef.current = L.map('property-map').setView([coordinates.lat, coordinates.lng], zoom);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapRef.current);

    // Add custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="background-color: #2563eb; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
          <div style="background-color: white; width: 12px; height: 12px; border-radius: 50%;"></div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    // Add marker
    markerRef.current = L.marker([coordinates.lat, coordinates.lng], {
      icon: customIcon,
    })
      .addTo(mapRef.current!)
      .bindPopup(`
        <div style="min-width: 200px;">
          <h3 style="font-weight: bold; margin-bottom: 5px;">Property Location</h3>
          <p style="color: #666; margin-bottom: 5px;">${address}</p>
          <a href="https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}" 
             target="_blank" 
             style="color: #2563eb; text-decoration: none;">
            Get Directions →
          </a>
        </div>
      `)
      .openPopup();

    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return <div id="property-map" className="h-full w-full rounded-lg" />;
}