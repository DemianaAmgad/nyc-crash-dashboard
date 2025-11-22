import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { loadCSV } from "../utils/loadCsv";

// Load Plotly dynamically
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function ExplorePage() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [borough, setBorough] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCSV().then((csvData) => {
      setData(csvData);
      setFiltered(csvData);
    });
  }, []);

  function generateReport() {
    let result = data;

    // Filter by borough (your dataset uses lowercase borough names)
    if (borough) {
      result = result.filter(
        (x) => String(x.BOROUGH)?.toLowerCase() === borough.toLowerCase()
      );
    }

    // Filter by year based on CRASH_DATETIME_x
    if (year) {
      result = result.filter((x) =>
        String(x.CRASH_DATETIME_x)?.includes(year)
      );
    }

    // Search anywhere in the row
    if (search) {
      const s = search.toLowerCase();
      result = result.filter((x) =>
        JSON.stringify(x).toLowerCase().includes(s)
      );
    }

    setFiltered(result);
  }

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Explore Crash Data</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        
        {/* Borough */}
        <select
          className="border p-2 rounded"
          value={borough}
          onChange={(e) => setBorough(e.target.value)}
        >
          <option value="">Select Borough</option>
          <option>queens</option>
          <option>brooklyn</option>
          <option>manhattan</option>
          <option>bronx</option>
          <option>staten island</option>
          <option>unknown</option>
        </select>

        {/* Year */}
        <select
          className="border p-2 rounded"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="">Select Year</option>
          <option>2019</option>
          <option>2018</option>
          <option>2017</option>
          <option>2016</option>
        </select>

        {/* Search */}
        <input
          className="border p-2 rounded"
          placeholder="Search (e.g. 'slippery' or 'sedan')"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Button */}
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
              x: filtered.map((d) => d.CRASH_DATETIME_x),
              y: filtered.map((d) => d["NUMBER OF PERSONS INJURED"] || 0),
              type: "bar",
              marker: { color: "royalblue" },
            },
          ]}
          layout={{
            title: "Number of Persons Injured Over Time",
            xaxis: { title: "Crash Date" },
            yaxis: { title: "Injuries" },
          }}
        />
        

        {/* Line Chart */}
<div className="mt-12">
  <Plot
    data={[
      {
        x: filtered.map((d) => d.CRASH_DATETIME_x),
        y: filtered.map((d) => d["NUMBER OF PERSONS INJURED"] || 0),
        type: "scatter",
        mode: "lines+markers",
        marker: { color: "red" },
      },
    ]}
    layout={{
      title: "Injuries Trend Over Time",
      xaxis: { title: "Crash Date" },
      yaxis: { title: "Injuries" },
    }}
  />
</div>
{/* Bar Chart – Injuries per Borough */}
<div className="mt-12">
  <Plot
    data={[
      {
        x: filtered.map((d) => d.BOROUGH),
        y: filtered.map((d) => d["NUMBER OF PERSONS INJURED"] || 0),
        type: "bar",
        marker: { color: "steelblue" },
      },
    ]}
    layout={{
      title: "Injuries by Borough",
      xaxis: { title: "Borough" },
      yaxis: { title: "Injuries" },
    }}
  />
</div>

{/* Pie Chart – Injury Types */}
<div className="mt-12">
  <Plot
    data={[
      {
        labels: filtered.map((d) => d.PERSON_INJURY),
        values: filtered.map((d) => 1), 
        type: "pie",
      },
    ]}
    layout={{ title: "Distribution of Injury Types" }}
  />
</div>


      </div>
    </div>
  );
}
