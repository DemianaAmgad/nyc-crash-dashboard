import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import useStore from '../store/useStore';
import FilterPanel from '../components/FilterPanel';
import SearchBar from '../components/SearchBar';

// Dynamically import charts to avoid SSR issues
const BarChart = dynamic(() => import('../components/Charts/BarChart'), { ssr: false });
const LineChart = dynamic(() => import('../components/Charts/LineChart'), { ssr: false });
const Heatmap = dynamic(() => import('../components/Charts/Heatmap'), { ssr: false });
const MapPlot = dynamic(() => import('../components/Charts/MapPlot'), { ssr: false });
const PieChart = dynamic(() => import('../components/Charts/PieChart'), { ssr: false });

/**
 * Explore page - Main interactive dashboard
 */
export default function Explore() {
  const { rawData, filteredData, isLoading, setRawData, applyFilters } = useStore();
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/api/load-data');
        if (response.ok) {
          const data = await response.json();
          setRawData(data);
          setDataLoaded(true);
        } else {
          console.error('Failed to load data');
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    if (rawData.length === 0) {
      loadData();
    } else {
      setDataLoaded(true);
    }
  }, [rawData.length, setRawData]);

  // Apply filters when data is loaded
  useEffect(() => {
    if (dataLoaded && rawData.length > 0) {
      applyFilters();
    }
  }, [dataLoaded, rawData, applyFilters]);

  const handleGenerateReport = () => {
    applyFilters();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Explore Data</h1>
          <p className="text-gray-600">Interactive dashboard with filters and visualizations</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Generate Report Button */}
        <div className="mb-6">
          <button
            onClick={handleGenerateReport}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors"
          >
            Generate Report
          </button>
        </div>

        {isLoading || !dataLoaded ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filter Panel - Left Side */}
            <div className="lg:col-span-1">
              <FilterPanel />
            </div>

            {/* Visualizations - Right Side */}
            <div className="lg:col-span-3 space-y-6">
              {/* Stats Summary */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Summary</h2>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary-600">{filteredData.length}</p>
                    <p className="text-sm text-gray-600">Total Records</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">
                      {filteredData.filter(item => 
                        (item.injury_type || item.person_injury || '').toLowerCase().includes('fatal')
                      ).length}
                    </p>
                    <p className="text-sm text-gray-600">Fatalities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">
                      {filteredData.filter(item => 
                        (item.injury_type || item.person_injury || '').toLowerCase().includes('injury')
                      ).length}
                    </p>
                    <p className="text-sm text-gray-600">Injuries</p>
                  </div>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div style={{ height: '400px' }}>
                  <BarChart data={filteredData} />
                </div>
              </div>

              {/* Line Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div style={{ height: '400px' }}>
                  <LineChart data={filteredData} />
                </div>
              </div>

              {/* Heatmap */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div style={{ height: '400px' }}>
                  <Heatmap data={filteredData} />
                </div>
              </div>

              {/* Map and Pie Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div style={{ height: '500px' }}>
                    <MapPlot data={filteredData} />
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div style={{ height: '500px' }}>
                    <PieChart data={filteredData} type="injury" />
                  </div>
                </div>
              </div>

              {/* Contributing Factors Pie Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div style={{ height: '400px' }}>
                  <PieChart data={filteredData} type="factor" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

