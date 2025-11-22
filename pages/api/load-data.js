import Papa from 'papaparse';
import fs from 'fs';
import path from 'path';

/**
 * API route to load and parse CSV data
 * Optimized for performance with caching
 */
let cachedData = null;

export default function handler(req, res) {
  // Return cached data if available
  if (cachedData) {
    return res.status(200).json(cachedData);
  }

  try {
    // Path to CSV file in public folder
    const csvPath = path.join(process.cwd(), 'public', 'data', 'integrated_cleaned_persons.csv');
    
    // Check if file exists
    if (!fs.existsSync(csvPath)) {
      return res.status(404).json({ 
        error: 'CSV file not found. Please ensure integrated_cleaned_persons.csv is in /public/data folder.' 
      });
    }

    // Read CSV file
    const fileContent = fs.readFileSync(csvPath, 'utf-8');

    // Parse CSV using PapaParse (synchronous for API route)
    const result = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => {
        // Normalize header names (remove spaces, lowercase)
        return header.trim().toLowerCase().replace(/\s+/g, '_');
      },
    });

    if (result.errors.length > 0) {
      console.error('CSV parsing errors:', result.errors);
    }

    // Cache the parsed data
    cachedData = result.data;
    
    // Return parsed data
    return res.status(200).json(cachedData);
  } catch (error) {
    console.error('Error loading CSV:', error);
    return res.status(500).json({ error: 'Failed to load CSV file' });
  }
}

