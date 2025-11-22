/**
 * Helper script to copy CSV file from Downloads to public/data
 * Run with: node scripts/copy-csv.js
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

const downloadsPath = path.join(os.homedir(), 'Downloads', 'integrated_cleaned_persons.csv');
const targetPath = path.join(__dirname, '..', 'public', 'data', 'integrated_cleaned_persons.csv');

try {
  // Check if source file exists
  if (!fs.existsSync(downloadsPath)) {
    console.error(`❌ File not found: ${downloadsPath}`);
    console.log('Please ensure integrated_cleaned_persons.csv is in your Downloads folder.');
    process.exit(1);
  }

  // Ensure target directory exists
  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Copy file
  fs.copyFileSync(downloadsPath, targetPath);
  console.log('✅ Successfully copied CSV file to public/data/integrated_cleaned_persons.csv');
} catch (error) {
  console.error('❌ Error copying file:', error.message);
  process.exit(1);
}

