import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

/**
 * Map visualization using scattermapbox for NYC locations
 */
const MapPlot = ({ data }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        lat: [],
        lon: [],
        text: [],
      };
    }

    // Sample data if too large (for performance)
    const sampleSize = Math.min(data.length, 5000);
    const sampled = data.length > sampleSize 
      ? data.filter((_, i) => i % Math.ceil(data.length / sampleSize) === 0)
      : data;

    const lat = [];
    const lon = [];
    const text = [];

    sampled.forEach((item, index) => {
      const latitude = parseFloat(item.latitude || item.lat);
      const longitude = parseFloat(item.longitude || item.lon || item.lng);

      if (!isNaN(latitude) && !isNaN(longitude) && 
          latitude >= 40 && latitude <= 41 && 
          longitude >= -74.5 && longitude <= -73.5) {
        lat.push(latitude);
        lon.push(longitude);
        text.push(
          `Borough: ${item.borough || 'Unknown'}<br>` +
          `Date: ${item.crash_date || 'N/A'}<br>` +
          `Type: ${item.vehicle_type || item.person_type || 'N/A'}`
        );
      }
    });

    return { lat, lon, text };
  }, [data]);

  return (
    <div className="w-full h-full">
      <Plot
        data={[
          {
            type: 'scattermapbox',
            mode: 'markers',
            lat: chartData.lat,
            lon: chartData.lon,
            text: chartData.text,
            marker: {
              size: 5,
              color: '#ef4444',
              opacity: 0.6,
            },
            hovertemplate: '%{text}<extra></extra>',
          },
        ]}
        layout={{
          title: 'Crash Locations in NYC',
          mapbox: {
            style: 'open-street-map',
            center: { lat: 40.7128, lon: -74.0060 },
            zoom: 10,
          },
          autosize: true,
          margin: { l: 0, r: 0, t: 50, b: 0 },
          height: 500,
        }}
        config={{
          displayModeBar: true,
          mapboxAccessToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '',
        }}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default MapPlot;

