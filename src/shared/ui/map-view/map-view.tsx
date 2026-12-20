'use client';

import React, { useEffect, useState } from 'react';

interface MapViewProps {
  position: [number, number];
  name?: string;
  zoom?: number;
  className?: string;
}

export function MapView({ position, name = 'Аптека', zoom = 15, className = 'w-full h-full' }: MapViewProps) {
  const [lat, lng] = position;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.005}%2C${lat - 0.003}%2C${lng + 0.005}%2C${lat + 0.003}&layer=mapnik&marker=${lat}%2C${lng}`;

  if (!isClient) {
    return (
      <div className={`flex items-center justify-center bg-muted/40 text-text-muted text-xs ${className}`}>
        Завантаження карти...
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <iframe
        title={name}
        width="100%"
        height="100%"
        className="border-0 w-full h-full min-h-[240px]"
        loading="lazy"
        src={mapUrl}
      />
    </div>
  );
}

export default MapView;
