'use client';

import React, { useSyncExternalStore } from 'react';

interface MapViewProps {
  position: [number, number];
  name?: string;
  zoom?: number;
  className?: string;
}

const emptySubscribe = () => () => {};

export function MapView({
  position,
  name = 'Аптека',
  zoom = 15,
  className = 'w-full h-full',
}: MapViewProps) {
  const [lat, lng] = position;
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const delta = 0.05 / Math.pow(2, zoom - 12);
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lng}`;

  if (!isClient) {
    return (
      <div
        className={`flex items-center justify-center bg-muted/40 text-text-muted text-xs ${className}`}
      >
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
