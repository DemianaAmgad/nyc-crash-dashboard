import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

/**
 * Pie chart showing injury distribution or contributing factors
 */
const PieChart = ({ data, type = 'injury' }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        labels: [],
        values: [],
      };
    }

    const counts = {};
    data.forEach(item => {
      const key = type === 'injury' 
        ? (item.injury_type || item.person_injury || 'Unknown')
        : (item.contributing_factor || 'Unknown');
      
      counts[key] = (counts[key] || 0) + 1;
    });

    // Sort and take top 8
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    return {
      labels: sorted.map(([label]) => label),
      values: sorted.map(([, value]) => value),
    };
  }, [data, type]);

  return (
    <div className="w-full h-full">
      <Plot
        data={[
          {
            labels: chartData.labels,
            values: chartData.values,
            type: 'pie',
            hole: 0.4,
            textinfo: 'label+percent',
            textposition: 'outside',
          },
        ]}
        layout={{
          title: type === 'injury' ? 'Injury Distribution' : 'Contributing Factors',
          autosize: true,
          responsive: true,
          margin: { l: 20, r: 20, t: 50, b: 20 },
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

export default PieChart;

