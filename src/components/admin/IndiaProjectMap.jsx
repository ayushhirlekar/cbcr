'use client';
import { useEffect, useRef, useState } from 'react';
import { useBlockchainEvents } from '../../hooks/useBlockchainEvents';

const IndiaProjectMap = () => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState(new Map());
  const { projects, isLoading } = useBlockchainEvents();

  // India center coordinates
  const INDIA_CENTER = [20.5937, 78.9629];
  const INDIA_ZOOM = 5;

  // Project status colors
  const statusConfig = {
    'submitted': { color: '#ef4444' },
    'under_verification': { color: '#f97316' },
    'verified': { color: '#3b82f6' },
    'credits_issued': { color: '#22c55e' }
  };

  // Demo project locations
  const demoProjectLocations = [
    { id: '1', name: 'Sundarbans Mangrove', coords: [21.9497, 88.1943], state: 'West Bengal', status: 'verified' },
    { id: '2', name: 'Kerala Backwaters', coords: [9.9312, 76.2673], state: 'Kerala', status: 'credits_issued' },
    { id: '3', name: 'Tamil Nadu Coast', coords: [11.1271, 78.6569], state: 'Tamil Nadu', status: 'under_verification' },
    { id: '4', name: 'Gujarat Mangroves', coords: [22.2587, 71.1924], state: 'Gujarat', status: 'submitted' },
    { id: '5', name: 'Odisha Coast', coords: [20.9517, 85.0985], state: 'Odisha', status: 'verified' },
    { id: '6', name: 'Andhra Pradesh', coords: [15.9129, 79.7400], state: 'Andhra Pradesh', status: 'credits_issued' },
    { id: '7', name: 'Mumbai Coast', coords: [19.0760, 72.8777], state: 'Maharashtra', status: 'submitted' },
    { id: '8', name: 'Goa Mangroves', coords: [15.2993, 74.1240], state: 'Goa', status: 'verified' }
  ];

  // Initialize map with better error handling
  useEffect(() => {
    let mounted = true;

    const initMap = async () => {
      try {
        const L = (await import('leaflet')).default;
        
        // Check if component is still mounted and ref exists
        if (!mounted || !mapRef.current || map) return;

        // Clear any existing leaflet instance
        if (mapRef.current._leaflet_id) {
          mapRef.current._leaflet_id = null;
        }

        // Fix Leaflet default markers
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });

        const mapInstance = L.map(mapRef.current, {
          zoomControl: true,
          attributionControl: true
        }).setView(INDIA_CENTER, INDIA_ZOOM);

        // Add tile layer with error handling
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 19
        }).addTo(mapInstance);

        if (mounted) {
          setMap(mapInstance);
          console.log('Map initialized successfully');
        }
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    };

    // Delay initialization to ensure DOM is ready
    const timer = setTimeout(initMap, 300);

    return () => {
      mounted = false;
      clearTimeout(timer);
      if (map) {
        try {
          map.remove();
        } catch (error) {
          console.warn('Error removing map:', error);
        }
        setMap(null);
      }
    };
  }, []);

  // Add markers when map is ready
  useEffect(() => {
    if (!map) return;

    const addMarkers = async () => {
      try {
        const L = (await import('leaflet')).default;
        
        // Clear existing markers
        markers.forEach(marker => {
          try {
            map.removeLayer(marker);
          } catch (error) {
            console.warn('Error removing marker:', error);
          }
        });
        setMarkers(new Map());

        const newMarkers = new Map();

        demoProjectLocations.forEach((project, index) => {
          try {
            // Create location pin icon
            const pinIcon = L.divIcon({
              html: `
                <div style="position: relative;">
                  <svg width="28" height="36" viewBox="0 0 24 32" fill="${statusConfig[project.status].color}" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" stroke="white" stroke-width="1.5"/>
                  </svg>
                </div>
              `,
              className: 'custom-pin-marker',
              iconSize: [28, 36],
              iconAnchor: [14, 36],
              popupAnchor: [0, -36]
            });

            const marker = L.marker(project.coords, { icon: pinIcon })
              .addTo(map)
              .bindPopup(`
                <div class="p-4 min-w-60">
                  <h3 class="font-semibold text-gray-900 text-lg mb-2">${project.name}</h3>
                  <div class="space-y-2">
                    <p class="text-sm text-gray-600">
                      <span class="font-medium">Location:</span> ${project.state}
                    </p>
                    <div class="flex items-center space-x-2">
                      <div class="w-3 h-3 rounded-full" style="background-color: ${statusConfig[project.status].color}"></div>
                      <span class="text-sm font-medium capitalize">${project.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                  <button class="mt-3 w-full px-4 py-2 text-white text-sm rounded-lg hover:opacity-90 transition-colors" style="background-color: #006989">
                    View Details
                  </button>
                </div>
              `);

            newMarkers.set(project.id, marker);
          } catch (error) {
            console.error('Error creating marker:', error);
          }
        });

        setMarkers(newMarkers);
        console.log(`Added ${newMarkers.size} markers to map`);
      } catch (error) {
        console.error('Error adding markers:', error);
      }
    };

    // Add markers after a short delay to ensure map is fully ready
    const timer = setTimeout(addMarkers, 500);
    return () => clearTimeout(timer);
  }, [map]);

  if (isLoading) {
    return (
      <div className="w-full bg-gray-100 rounded-lg flex items-center justify-center" style={{ height: '500px' }}>
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-2" style={{ borderColor: '#006989' }}></div>
          <p className="text-gray-600">Loading map data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: '500px' }}>
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
};

export default IndiaProjectMap;
