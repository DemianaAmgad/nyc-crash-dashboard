import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import useStore from '../store/useStore';

/**
 * Report page - Auto-generates dashboard summary
 */
export default function Report() {
  const router = useRouter();
  const { filteredData, rawData, setRawData, applyFilters } = useStore();
  const [dataLoaded, setDataLoaded] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/api/load-data');
        if (response.ok) {
          const data = await response.json();
          setRawData(data);
          setDataLoaded(true);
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

  useEffect(() => {
    if (dataLoaded) {
      applyFilters();
      setReportGenerated(true);
    }
  }, [dataLoaded, applyFilters]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (!filteredData || filteredData.length === 0) {
      return {
        totalCrashes: 0,
        totalInjuries: 0,
        totalFatalities: 0,
        topContributingFactors: [],
        narrative: '',
      };
    }

    const totalCrashes = filteredData.length;
    const totalInjuries = filteredData.filter(item =>
      (item.injury_type || item.person_injury || '').toLowerCase().includes('injury')
    ).length;
    const totalFatalities = filteredData.filter(item =>
      (item.injury_type || item.person_injury || '').toLowerCase().includes('fatal')
    ).length;

    // Top contributing factors
    const factorCounts = {};
    filteredData.forEach(item => {
      const factor = item.contributing_factor || 'Unknown';
      factorCounts[factor] = (factorCounts[factor] || 0) + 1;
    });

    const topContributingFactors = Object.entries(factorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([factor, count]) => ({ factor, count }));

    // Generate narrative
    const boroughCounts = {};
    filteredData.forEach(item => {
      const borough = item.borough || 'Unknown';
      boroughCounts[borough] = (boroughCounts[borough] || 0) + 1;
    });
    const topBorough = Object.entries(boroughCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    const narrative = `
      This report analyzes ${totalCrashes} crash records. 
      ${totalInjuries} incidents resulted in injuries, while ${totalFatalities} were fatal. 
      The borough with the most crashes is ${topBorough} with ${boroughCounts[topBorough] || 0} incidents.
      The most common contributing factor is "${topContributingFactors[0]?.factor || 'N/A'}" with ${topContributingFactors[0]?.count || 0} occurrences.
    `.trim();

    return {
      totalCrashes,
      totalInjuries,
      totalFatalities,
      topContributingFactors,
      narrative,
    };
  }, [filteredData]);

  const handleExportPDF = () => {
    window.print();
  };

  if (!dataLoaded || !reportGenerated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Generating report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dynamic Report</h1>
            <p className="text-gray-600">Generated on {new Date().toLocaleDateString()}</p>
          </div>

          {/* Key Statistics */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Statistics</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-blue-600">{stats.totalCrashes}</p>
                <p className="text-sm text-gray-600 mt-1">Total Crashes</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-orange-600">{stats.totalInjuries}</p>
                <p className="text-sm text-gray-600 mt-1">Total Injuries</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-red-600">{stats.totalFatalities}</p>
                <p className="text-sm text-gray-600 mt-1">Total Fatalities</p>
              </div>
            </div>
          </section>

          {/* Top Contributing Factors */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Top 5 Contributing Factors</h2>
            <div className="space-y-2">
              {stats.topContributingFactors.map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                  <span className="font-medium text-gray-700">
                    {index + 1}. {item.factor}
                  </span>
                  <span className="text-primary-600 font-semibold">{item.count} occurrences</span>
                </div>
              ))}
            </div>
          </section>

          {/* Narrative Summary */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Summary</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-700 leading-relaxed">{stats.narrative}</p>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleExportPDF}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Export to PDF
            </button>
            <button
              onClick={() => router.push('/explore')}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Back to Explore
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

