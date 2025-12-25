'use client';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    L: any;
  }
}

interface Project {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  credits: number;
  status: 'Active Projects' | 'Credits Issued' | 'Under Verification';
  organization: string;
}

interface InteractiveMapProps {
  height?: string;
  showControls?: boolean;
  showProjectMarkers?: boolean;
  className?: string;
  center?: [number, number];
  zoom?: number;
}

const projects: Project[] = [
  {
    id: 'PRJ-001',
    name: 'Sundarbans Mangrove Restoration',
    location: 'West Bengal',
    lat: 21.9482,
    lng: 88.7828,
    credits: 15000,
    status: 'Active Projects',
    organization: 'West Bengal Forest NGO'
  },
  {
    id: 'PRJ-002', 
    name: 'Kerala Backwater Conservation',
    location: 'Kerala',
    lat: 9.4981,
    lng: 76.3388,
    credits: 12500,
    status: 'Credits Issued',
    organization: 'Kerala Coastal Protection Society'
  },
  {
    id: 'PRJ-003',
    name: 'Tamil Nadu Coastal Restoration', 
    location: 'Tamil Nadu',
    lat: 9.2876,
    lng: 79.3129,
    credits: 22000,
    status: 'Under Verification',
    organization: 'Tamil Nadu Marine Conservation Trust'
  },
  {
    id: 'PRJ-004',
    name: 'Gujarat Mangrove Project',
    location: 'Gujarat',
    lat: 22.2587,
    lng: 71.1924,
    credits: 18500,
    status: 'Active Projects', 
    organization: 'Gujarat Coastal Foundation'
  },
  {
    id: 'PRJ-005',
    name: 'Maharashtra Coastal Protection',
    location: 'Maharashtra', 
    lat: 18.5204,
    lng: 73.8567,
    credits: 14200,
    status: 'Under Verification',
    organization: 'Maharashtra Marine Institute'
  },
  {
    id: 'PRJ-006',
    name: 'Andhra Pradesh Coastal Restoration',
    location: 'Andhra Pradesh',
    lat: 15.9129,
    lng: 79.7400,
    credits: 16800,
    status: 'Credits Issued',
    organization: 'AP Coastal Development Authority'
  }
];

const getMarkerColor = (status: string) => {
  switch (status) {
    case 'Active Projects': return '#10b981'; // emerald-500
    case 'Credits Issued': return '#3b82f6';  // blue-500  
    case 'Under Verification': return '#f59e0b'; // amber-500
    default: return '#6b7280'; // gray-500
  }
};

const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  height = '400px',
  showControls = true,
  showProjectMarkers = true,
  className = '',
  center = [20.5937, 78.9629], // Center of India
  zoom = 5
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Load Leaflet CSS and JS
    const loadLeaflet = async () => {
      if (!window.L) {
        // Load CSS
        const cssLink = document.createElement('link');
        cssLink.rel = 'stylesheet';
        cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
        cssLink.crossOrigin = '';
        document.head.appendChild(cssLink);

        // Load JS
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
        script.crossOrigin = '';
        
        await new Promise((resolve) => {
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      if (mapRef.current && !leafletMapRef.current) {
        // Initialize map
        leafletMapRef.current = window.L.map(mapRef.current, {
          zoomControl: showControls
        }).setView(center, zoom);

        // Add tile layer
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(leafletMapRef.current);

        // Add project markers
        if (showProjectMarkers) {
          projects.forEach((project) => {
            const color = getMarkerColor(project.status);
            
            // Create custom icon
            const customIcon = window.L.divIcon({
              className: 'custom-marker',
              html: `
                <div style="
                  width: 16px;
                  height: 16px;
                  background-color: ${color};
                  border: 2px solid white;
                  border-radius: 50%;
                  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                  position: relative;
                ">
                  <div style="
                    width: 32px;
                    height: 32px;
                    background-color: ${color};
                    opacity: 0.3;
                    border-radius: 50%;
                    position: absolute;
                    top: -8px;
                    left: -8px;
                    animation: pulse 2s infinite;
                  "></div>
                </div>
                <style>
                  @keyframes pulse {
                    0% { transform: scale(0.8); opacity: 0.3; }
                    50% { transform: scale(1.2); opacity: 0.1; }
                    100% { transform: scale(0.8); opacity: 0.3; }
                  }
                </style>
              `,
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            });

            // Add marker with popup
            const marker = window.L.marker([project.lat, project.lng], { 
              icon: customIcon 
            }).addTo(leafletMapRef.current);

            const popupContent = `
              <div style="min-width: 200px; padding: 8px;">
                <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #1f2937;">
                  ${project.name}
                </h3>
                <div style="margin-bottom: 8px;">
                  <span style="display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 10px; font-weight: 500; 
                    background-color: ${color}20; color: ${color}; border: 1px solid ${color}40;">
                    ${project.status}
                  </span>
                </div>
                <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
                  <strong>📍 Location:</strong> ${project.location}
                </p>
                <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
                  <strong>🏢 Organization:</strong> ${project.organization}
                </p>
                <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
                  <strong>💰 Credits:</strong> <span style="font-weight: 600; color: ${color};">
                    ${project.credits.toLocaleString()} tCO₂e
                  </span>
                </p>
                <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
                  <strong>🆔 Project ID:</strong> ${project.id}
                </p>
              </div>
            `;

            marker.bindPopup(popupContent, {
              maxWidth: 250,
              className: 'custom-popup'
            });
          });
        }

        // Add custom CSS for popups
        const style = document.createElement('style');
        style.textContent = `
          .custom-popup .leaflet-popup-content-wrapper {
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
          .custom-popup .leaflet-popup-content {
            margin: 0;
          }
          .custom-marker {
            background: transparent !important;
            border: none !important;
          }
        `;
        document.head.appendChild(style);
      }
    };

    loadLeaflet().catch(console.error);

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, [center, zoom, showControls, showProjectMarkers]);

  return (
    <div 
      ref={mapRef} 
      className={className}
      style={{ height, width: '100%', borderRadius: '12px', overflow: 'hidden' }}
    />
  );
};

export default InteractiveMap;
