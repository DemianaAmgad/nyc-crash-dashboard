import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

/**
 * Heatmap showing crashes by hour of day vs day of week
 */
const Heatmap = ({ data }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        z: [],
        x: [],
        y: [],
      };
    }

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const hours = Array.from({ length: 24 }, (_, i) => i);

    // Initialize matrix
    const matrix = daysOfWeek.map(() => hours.map(() => 0));

    data.forEach(item => {
      const dateStr = item.crash_date || item.crash_time;
      if (!dateStr) return;

      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return;

      const dayOfWeek = date.getDay();
      const hour = item.crash_time 
        ? parseInt(item.crash_time.split(':')[0]) 
        : date.getHours();

      if (dayOfWeek >= 0 && dayOfWeek < 7 && hour >= 0 && hour < 24) {
        matrix[dayOfWeek][hour]++;
      }
    });

    return {
      z: matrix,
      x: hours.map(h => `${h}:00`),
      y: daysOfWeek,
    };
  }, [data]);

  return (
    <div className="w-full h-full">
      <Plot
        data={[
          {
            z: chartData.z,
            x: chartData.x,
            y: chartData.y,
            type: 'heatmap',
            colorscale: 'YlOrRd',
            showscale: true,
          },
        ]}
        layout={{
          title: 'Crashes by Hour of Day vs Day of Week',
          xaxis: { title: 'Hour of Day' },
          yaxis: { title: 'Day of Week' },
          autosize: true,
          responsive: true,
          margin: { l: 80, r: 20, t: 50, b: 80 },
        }}
        config={{
          displayModeBar: true,
          responsive: true,
        }}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default Heatmap;

