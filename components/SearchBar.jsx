import { useState, useEffect, useRef } from 'react';
import useStore from '../store/useStore';

/**
 * SearchBar component with NLP keyword extraction
 * Parses user input and automatically updates filters
 */
const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const timeoutRef = useRef(null);

  // Debounce search query updates
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [localQuery, setSearchQuery]);

  const handleSearchChange = (e) => {
    setLocalQuery(e.target.value);
  };

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
  };

  return (
    <div className="w-full mb-4">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
        Search Query (e.g., "Brooklyn 2022 pedestrian crashes")
      </label>
      <div className="relative">
        <input
          id="search"
          type="text"
          value={localQuery}
          onChange={handleSearchChange}
          placeholder="Type your search query here..."
          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        {localQuery && (
          <button
            onClick={handleClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-500">
        Supports keywords: borough names, years, vehicle types (pedestrian, cyclist, motorist), injury types
      </p>
    </div>
  );
};

export default SearchBar;

