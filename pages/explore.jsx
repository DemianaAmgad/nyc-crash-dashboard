import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { loadCSV } from "../utils/loadCsv";

// Load Plotly dynamically to avoid SSR issues
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function ExplorePage() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [borough, setBorough] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");

  // Load CSV on page load
  useEffect(() => {
    loadCSV().then((csvData) => {
      setData(csvData);
      setFiltered(csvData);
    });
  }, []);

  function generateReport() {
    let result = data;

    if (borough) {
      result = result.filter((x) => x.BOROUGH === borough);
    }

    if (year) {
      result = result.filter((x) => x.CRASH_DATE?.includes(year));
    }

    if (search) {
      const s = search.toLowerCase();
      result = result.filter((x) => JSON.stringify(x).toLowerCase().includes(s));
    }

    setFiltered(result);
  }

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Explore Crash Data</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        
        {/* Borough Filter */}
        <select
          value={borough}
          onChange={(e) => setBorough(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Borough</option>
          <option>Manhattan</option>
          <option>Brooklyn</option>
          <option>Queens</option>
          <option>Bronx</option>
          <option>Staten Island</option>
        </select>

        {/* Year Filter */}
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Year</option>
          <option>2025</option>
          <option>2024</option>
          <option>2023</option>
          <option>2022</option>
          <option>2021</option>
          <option>2020</option>
        </select>

        {/* Search field */}
        <input
          type="text"
          placeholder="Search (ex: Brooklyn 2022)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      {/* Generate Report Button */}
      <button
        onClick={generateReport}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Generate Report
      </button>

      {/* Chart */}
      <div className="mt-10">
        <Plot
          data={[
            {
              x: filtered.map((d) => d.CRASH_DATE),
              y: filtered.map((d) => d.INJURED_PEDESTRIANS || 0),
              type: "bar",
              marker: { color: "royalblue" },
            },
          ]}
          layout={{
            title: "Pedestrian Injuries Over Time",
            xaxis: { title: "Date" },
            yaxis: { title: "Injuries" },
          }}
        />
      </div>
    </div>
  );
}
