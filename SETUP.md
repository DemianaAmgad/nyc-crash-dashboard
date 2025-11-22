# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Add Your CSV File

You have two options:

### Option A: Manual Copy
Copy `integrated_cleaned_persons.csv` from your Downloads folder to:
```
public/data/integrated_cleaned_persons.csv
```

### Option B: Use Helper Script (Windows/Mac/Linux)
```bash
node scripts/copy-csv.js
```

This script will automatically copy the file from your Downloads folder.

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 4: (Optional) Add Mapbox Token

For enhanced map visualizations, create a `.env.local` file:

```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

Get your token from: https://account.mapbox.com/access-tokens/

**Note**: The map will work without a token using OpenStreetMap, but may have some limitations.

## Troubleshooting

### CSV File Not Found
- Ensure the file is named exactly `integrated_cleaned_persons.csv`
- Check that it's in `public/data/` directory
- Verify the file is not corrupted

### Build Errors
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Run `npm run dev`

### Port Already in Use
- Change the port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

