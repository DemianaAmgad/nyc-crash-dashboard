# NYC Crash Data Visualization Dashboard

A comprehensive, interactive data visualization website for exploring NYC crash data. Built with Next.js, React, Plotly.js, and TailwindCSS.

## 🚀 Features

- **Interactive Dashboard**: Explore data with multiple filter options and search capabilities
- **Advanced Search**: NLP-powered keyword extraction from natural language queries
- **Multiple Visualizations**: 
  - Bar charts (crashes per borough)
  - Line charts (crashes over time)
  - Heatmaps (hour vs day of week)
  - Map visualizations (geographic distribution)
  - Pie charts (injury distribution, contributing factors)
- **Dynamic Report Generation**: Auto-generate comprehensive reports with statistics
- **Performance Optimized**: Lazy loading, memoization, and efficient data processing
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

### 2. Add CSV Data File

Place your `integrated_cleaned_persons.csv` file in the `public/data/` directory:

```
public/
  data/
    integrated_cleaned_persons.csv
```

**Note**: If your CSV file is currently in the Downloads folder, copy it to `public/data/integrated_cleaned_persons.csv`

### 3. Run Development Server

```bash
npm run dev
```

or

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
├── components/
│   ├── Charts/
│   │   ├── BarChart.jsx          # Bar chart component
│   │   ├── LineChart.jsx         # Line chart component
│   │   ├── Heatmap.jsx           # Heatmap component
│   │   ├── MapPlot.jsx           # Map visualization
│   │   └── PieChart.jsx          # Pie chart component
│   ├── FilterPanel.jsx           # Filter sidebar component
│   ├── SearchBar.jsx             # Search bar with NLP
│   └── Navigation.jsx            # Site navigation
├── pages/
│   ├── api/
│   │   └── load-data.js          # API route for CSV loading
│   ├── index.jsx                 # Home page
│   ├── explore.jsx               # Main dashboard page
│   ├── report.jsx                # Report generation page
│   ├── about.jsx                 # About/team page
│   └── _app.js                   # App wrapper
├── public/
│   └── data/
│       └── integrated_cleaned_persons.csv  # Dataset (add your file here)
├── store/
│   └── useStore.js               # Zustand state management
├── styles/
│   └── globals.css               # Global styles
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # TailwindCSS configuration
└── package.json                  # Dependencies

```

## 🎯 Usage

### Explore Page

1. Navigate to "Explore Data" from the home page
2. Use the filter panel on the left to select:
   - Borough
   - Year
   - Vehicle Type
   - Contributing Factor
   - Injury Type
3. Use the search bar to type natural language queries (e.g., "Brooklyn 2022 pedestrian crashes")
4. Click "Generate Report" to update all visualizations
5. Interact with charts (zoom, hover, click)

### Report Page

1. Navigate to "Generate Dynamic Report"
2. The report automatically generates based on current filters
3. View key statistics, top contributing factors, and narrative summary
4. Export to PDF using the "Export to PDF" button

### Search Functionality

The search bar supports natural language queries with automatic keyword extraction:

- **Boroughs**: "Brooklyn", "Manhattan", "Queens", "Bronx", "Staten Island"
- **Years**: "2022", "2021", etc.
- **Vehicle Types**: "pedestrian", "cyclist", "bicycle", "motorist", "motor vehicle"
- **Injury Types**: "fatal", "fatality", "injury", "injured"

Example queries:
- "Brooklyn 2022 pedestrian crashes"
- "Manhattan cyclist fatalities"
- "Queens 2021 motor vehicle injuries"

## 🚀 Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Option 2: Deploy via GitHub

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and configure the build
5. Add your CSV file to the repository in `public/data/` or use environment variables

### Important Notes for Deployment

- Ensure `integrated_cleaned_persons.csv` is included in your repository or uploaded separately
- The CSV file should be in `public/data/integrated_cleaned_persons.csv`
- For large CSV files, consider using environment variables or external storage
- Map visualization requires a Mapbox token (optional): Set `NEXT_PUBLIC_MAPBOX_TOKEN` in environment variables

## 🧪 Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 📊 Data Format

The CSV file should contain columns such as:
- `borough` - Borough name
- `crash_date` or `date` - Date of crash
- `crash_time` or `time` - Time of crash
- `vehicle_type` or `person_type` - Type of vehicle/person
- `contributing_factor` - Contributing factor
- `injury_type` or `person_injury` - Type of injury
- `latitude` / `longitude` - Geographic coordinates (optional for map)

The API route automatically normalizes column names (lowercase, underscores).

## 👥 Team Members

See the "About" page for detailed information about team members, their research questions, and contributions.

## 🛠️ Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **Plotly.js** - Interactive visualizations
- **TailwindCSS** - Styling
- **Zustand** - State management
- **PapaParse** - CSV parsing

## 📝 License

This project is part of a Data Engineering & Visualization course.

## 🤝 Contributing

This is a course project. For questions or issues, please contact the team.

---

**Note**: Make sure to place your `integrated_cleaned_persons.csv` file in the `public/data/` directory before running the application.

