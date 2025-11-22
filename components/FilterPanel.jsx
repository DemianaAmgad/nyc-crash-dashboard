import { useEffect, useMemo } from 'react';
import useStore from '../store/useStore';

/**
 * FilterPanel component with dropdown filters
 * Displays available options based on raw data
 */
const FilterPanel = () => {
  const { rawData, filters, updateFilter, clearFilters } = useStore();

  // Extract unique values for each filter type from raw data
  const filterOptions = useMemo(() => {
    if (!rawData || rawData.length === 0) {
      return {
        borough: [],
        year: [],
        vehicleType: [],
        contributingFactor: [],
        injuryType: [],
      };
    }

    const boroughs = [...new Set(rawData.map(item => item.borough).filter(Boolean))].sort();
    const years = [...new Set(rawData.map(item => 
      item.year || item.crash_date?.substring(0, 4)
    ).filter(Boolean))].sort();
    const vehicleTypes = [...new Set(rawData.map(item => 
      item.vehicle_type || item.person_type
    ).filter(Boolean))].sort();
    const contributingFactors = [...new Set(rawData.map(item => 
      item.contributing_factor
    ).filter(Boolean))].sort();
    const injuryTypes = [...new Set(rawData.map(item => 
      item.injury_type || item.person_injury
    ).filter(Boolean))].sort();

    return {
      borough: boroughs,
      year: years,
      vehicleType: vehicleTypes,
      contributingFactor: contributingFactors,
      injuryType: injuryTypes,
    };
  }, [rawData]);

  const handleFilterChange = (filterType, value) => {
    const currentValues = filters[filterType] || [];
    let newValues;
    
    if (currentValues.includes(value)) {
      // Remove if already selected
      newValues = currentValues.filter(v => v !== value);
    } else {
      // Add if not selected
      newValues = [...currentValues, value];
    }
    
    updateFilter(filterType, newValues);
  };

  const FilterSection = ({ title, filterType, options }) => (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {title}
      </label>
      <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-2 bg-white">
        {options.length === 0 ? (
          <p className="text-xs text-gray-400">No options available</p>
        ) : (
          options.map((option) => {
            const isSelected = (filters[filterType] || []).includes(option);
            return (
              <label
                key={option}
                className="flex items-center space-x-2 py-1 px-2 hover:bg-gray-50 rounded cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleFilterChange(filterType, option)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            );
          })
        )}
      </div>
      {(filters[filterType] || []).length > 0 && (
        <p className="mt-1 text-xs text-primary-600">
          {(filters[filterType] || []).length} selected
        </p>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-800 underline"
        >
          Clear All
        </button>
      </div>

      <FilterSection
        title="Borough"
        filterType="borough"
        options={filterOptions.borough}
      />

      <FilterSection
        title="Year"
        filterType="year"
        options={filterOptions.year}
      />

      <FilterSection
        title="Vehicle Type"
        filterType="vehicleType"
        options={filterOptions.vehicleType}
      />

      <FilterSection
        title="Contributing Factor"
        filterType="contributingFactor"
        options={filterOptions.contributingFactor}
      />

      <FilterSection
        title="Injury Type"
        filterType="injuryType"
        options={filterOptions.injuryType}
      />
    </div>
  );
};

export default FilterPanel;

