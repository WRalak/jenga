'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';

interface LocationPickerProps {
  onLocationSelect: (lat: number, lng: number) => void;
  initialLocation?: {
    lat: number;
    lng: number;
  };
}

export default function LocationPicker({ onLocationSelect, initialLocation }: LocationPickerProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [coordinates, setCoordinates] = useState(
    initialLocation || { lat: -1.286389, lng: 36.817223 }
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize map
    mapRef.current = L.map('location-picker').setView([coordinates.lat, coordinates.lng], 13);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapRef.current);

    // Add custom icon
    const customIcon = L.divIcon({
      className: 'location-picker-marker',
      html: `
        <div style="background-color: #2563eb; width: 40px; height: 40px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
          <svg style="color: white; width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
    });

    // Add initial marker
    markerRef.current = L.marker([coordinates.lat, coordinates.lng], {
      icon: customIcon,
      draggable: true,
    }).addTo(mapRef.current!);

    // Handle marker drag
    markerRef.current.on('dragend', function () {
      const latlng = markerRef.current!.getLatLng();
      setCoordinates({ lat: latlng.lat, lng: latlng.lng });
      onLocationSelect(latlng.lat, latlng.lng);
    });

    // Handle map click
    mapRef.current.on('click', function (e) {
      const { lat, lng } = e.latlng;
      markerRef.current!.setLatLng([lat, lng]);
      setCoordinates({ lat, lng });
      onLocationSelect(lat, lng);
    });

    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="h-full w-full relative">
      <div id="location-picker" className="h-full w-full"></div>
      
      {/* Coordinates Display */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
        <div className="flex items-center space-x-2 mb-2">
          <MapPin className="h-5 w-5 text-primary" />
          <span className="font-semibold">Selected Location</span>
        </div>
        <div className="text-sm">
          <p>
            <span className="font-medium">Latitude:</span>{' '}
            <span className="text-gray-700">{coordinates.lat.toFixed(6)}</span>
          </p>
          <p>
            <span className="font-medium">Longitude:</span>{' '}
            <span className="text-gray-700">{coordinates.lng.toFixed(6)}</span>
          </p>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Drag the marker or click on the map to select location
        </p>
      </div>
    </div>
  );
}