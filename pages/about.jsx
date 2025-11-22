import Link from 'next/link';

/**
 * About page - Team member information
 */
export default function About() {
  const teamMembers = [
    {
      name: 'Team Member 1',
      researchQuestion: 'What are the patterns of crashes across different boroughs?',
      contributions: [
        'Data cleaning and preprocessing',
        'Borough-based analysis',
        'Bar chart visualization',
      ],
    },
    {
      name: 'Team Member 2',
      researchQuestion: 'How do crash frequencies vary over time?',
      contributions: [
        'Time series analysis',
        'Line chart implementation',
        'Data integration',
      ],
    },
    {
      name: 'Team Member 3',
      researchQuestion: 'What are the peak hours and days for crashes?',
      contributions: [
        'Temporal pattern analysis',
        'Heatmap visualization',
        'Filter panel development',
      ],
    },
    {
      name: 'Team Member 4',
      researchQuestion: 'Where are crashes geographically concentrated?',
      contributions: [
        'Geospatial analysis',
        'Map visualization',
        'Location data processing',
      ],
    },
    {
      name: 'Team Member 5',
      researchQuestion: 'What are the main contributing factors to crashes?',
      contributions: [
        'Factor analysis',
        'Pie chart visualizations',
        'Report generation',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">About the Team</h1>
            <p className="text-gray-600">
              Learn about our team members and their contributions to this project
            </p>
          </div>

          {/* Team Members */}
          <div className="space-y-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                  {member.name}
                </h2>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-600 mb-1">
                    Research Question:
                  </h3>
                  <p className="text-gray-700 italic">{member.researchQuestion}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">
                    Contributions:
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {member.contributions.map((contribution, idx) => (
                      <li key={idx}>{contribution}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Project Info */}
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Project Overview</h2>
            <p className="text-gray-700 mb-4">
              This project involved comprehensive data engineering and visualization of NYC crash data.
              The team worked collaboratively to clean, integrate, and analyze the dataset, resulting
              in this interactive dashboard.
            </p>
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Technologies Used</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Next.js & React for the frontend framework</li>
                <li>Plotly.js for interactive visualizations</li>
                <li>TailwindCSS for styling</li>
                <li>Zustand for state management</li>
                <li>PapaParse for CSV parsing</li>
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 text-center">
            <Link href="/">
              <button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

