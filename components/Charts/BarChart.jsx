import { useMemo } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Plotly to avoid SSR issues
const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

/**
 * Bar chart showing crashes per borough
 */
const BarChart = ({ data }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        x: [],
        y: [],
      };
    }

    // Count crashes by borough
    const boroughCounts = {};
    data.forEach(item => {
      const borough = item.borough || 'Unknown';
      boroughCounts[borough] = (boroughCounts[borough] || 0) + 1;
    });

    // Sort by count descending
    const sorted = Object.entries(boroughCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10); // Top 10

    return {
      x: sorted.map(([borough]) => borough),
      y: sorted.map(([, count]) => count),
    };
  }, [data]);

  return (
    <div className="w-full h-full">
      <Plot
        data={[
          {
            x: chartData.x,
            y: chartData.y,
            type: 'bar',
            marker: {
              color: chartData.y,
              colorscale: 'Blues',
            },
          },
        ]}
        layout={{
          title: 'Crashes per Borough',
          xaxis: { title: 'Borough' },
          yaxis: { title: 'Number of Crashes' },
          autosize: true,
          responsive: true,
          margin: { l: 50, r: 20, t: 50, b: 50 },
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

export default BarChart;

