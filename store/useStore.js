import { create } from 'zustand';

/**
 * Zustand store for managing application state
 * Handles filters, search queries, and filtered data caching
 */
const useStore = create((set, get) => ({
  // Raw data loaded from CSV
  rawData: [],
  
  // Filter state
  filters: {
    borough: [],
    year: [],
    vehicleType: [],
    contributingFactor: [],
    injuryType: [],
  },
  
  // Search query for NLP filtering
  searchQuery: '',
  
  // Cached filtered data (memoized)
  filteredData: [],
  
  // Loading state
  isLoading: false,
  
  // Set raw data
  setRawData: (data) => set({ rawData: data }),
  
  // Update filters
  updateFilter: (filterType, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [filterType]: value,
      },
    }));
    // Auto-apply filters when updated
    get().applyFilters();
  },
  
  // Update search query
  setSearchQuery: (query) => {
    set({ searchQuery: query });
    // Parse search query and update filters
    get().parseSearchQuery(query);
  },
  
  // Parse search query using basic NLP keyword extraction
  parseSearchQuery: (query) => {
    const lowerQuery = query.toLowerCase();
    const { filters } = get();
    const newFilters = { ...filters };
    
    // Extract borough
    const boroughs = ['manhattan', 'brooklyn', 'queens', 'bronx', 'staten island'];
    const foundBorough = boroughs.find(b => lowerQuery.includes(b));
    if (foundBorough) {
      newFilters.borough = [foundBorough];
    }
    
    // Extract year (4-digit number)
    const yearMatch = lowerQuery.match(/\b(20\d{2})\b/);
    if (yearMatch) {
      newFilters.year = [yearMatch[1]];
    }
    
    // Extract person type / vehicle type
    if (lowerQuery.includes('pedestrian')) {
      newFilters.vehicleType = [...new Set([...newFilters.vehicleType, 'pedestrian'])];
    }
    if (lowerQuery.includes('cyclist') || lowerQuery.includes('bicycle')) {
      newFilters.vehicleType = [...new Set([...newFilters.vehicleType, 'bicycle'])];
    }
    if (lowerQuery.includes('motorist') || lowerQuery.includes('motor vehicle')) {
      newFilters.vehicleType = [...new Set([...newFilters.vehicleType, 'motor vehicle'])];
    }
    
    // Extract injury keywords
    if (lowerQuery.includes('fatal') || lowerQuery.includes('fatality')) {
      newFilters.injuryType = [...new Set([...newFilters.injuryType, 'fatal'])];
    }
    if (lowerQuery.includes('injury') || lowerQuery.includes('injured')) {
      newFilters.injuryType = [...new Set([...newFilters.injuryType, 'injury'])];
    }
    
    set({ filters: newFilters });
    get().applyFilters();
  },
  
  // Clear all filters
  clearFilters: () => {
    set({
      filters: {
        borough: [],
        year: [],
        vehicleType: [],
        contributingFactor: [],
        injuryType: [],
      },
      searchQuery: '',
    });
    get().applyFilters();
  },
  
  // Apply filters to raw data
  applyFilters: () => {
    const { rawData, filters } = get();
    
    if (!rawData || rawData.length === 0) {
      set({ filteredData: [] });
      return;
    }
    
    // Filter data based on active filters
    let filtered = [...rawData];
    
    // Filter by borough
    if (filters.borough.length > 0) {
      filtered = filtered.filter(item => 
        filters.borough.some(b => 
          item.borough?.toLowerCase().includes(b.toLowerCase())
        )
      );
    }
    
    // Filter by year
    if (filters.year.length > 0) {
      filtered = filtered.filter(item => 
        filters.year.includes(String(item.year || item.crash_date?.substring(0, 4)))
      );
    }
    
    // Filter by vehicle type
    if (filters.vehicleType.length > 0) {
      filtered = filtered.filter(item => 
        filters.vehicleType.some(vt => 
          item.vehicle_type?.toLowerCase().includes(vt.toLowerCase()) ||
          item.person_type?.toLowerCase().includes(vt.toLowerCase())
        )
      );
    }
    
    // Filter by contributing factor
    if (filters.contributingFactor.length > 0) {
      filtered = filtered.filter(item => 
        filters.contributingFactor.some(cf => 
          item.contributing_factor?.toLowerCase().includes(cf.toLowerCase())
        )
      );
    }
    
    // Filter by injury type
    if (filters.injuryType.length > 0) {
      filtered = filtered.filter(item => 
        filters.injuryType.some(it => 
          item.injury_type?.toLowerCase().includes(it.toLowerCase()) ||
          item.person_injury?.toLowerCase().includes(it.toLowerCase())
        )
      );
    }
    
    set({ filteredData: filtered });
  },
}));

export default useStore;

