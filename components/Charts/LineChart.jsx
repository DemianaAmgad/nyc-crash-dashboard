import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

/**
 * Line chart showing crashes over time
 */
const LineChart = ({ data }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        dates: [],
        counts: [],
      };
    }

    // Group by date (month-year)
    const dateCounts = {};
    data.forEach(item => {
      const dateStr = item.crash_date || item.date;
      if (!dateStr) return;
      
      // Extract year-month
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return;
      
      const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      dateCounts[monthYear] = (dateCounts[monthYear] || 0) + 1;
    });

    // Sort by date
    const sorted = Object.entries(dateCounts).sort((a, b) => a[0].localeCompare(b[0]));

    return {
      dates: sorted.map(([date]) => date),
      counts: sorted.map(([, count]) => count),
    };
  }, [data]);

  return (
    <div className="w-full h-full">
      <Plot
        data={[
          {
            x: chartData.dates,
            y: chartData.counts,
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#3b82f6', width: 2 },
            marker: { size: 6 },
          },
        ]}
        layout={{
          title: 'Crashes Over Time',
          xaxis: { title: 'Date (Month-Year)' },
          yaxis: { title: 'Number of Crashes' },
          autosize: true,
          responsive: true,
          margin: { l: 50, r: 20, t: 50, b: 80 },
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

export default LineChart;

