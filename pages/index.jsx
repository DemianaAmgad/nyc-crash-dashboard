import Link from 'next/link';
import { useRouter } from 'next/router';

/**
 * Home page with navigation to other sections
 */
export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            NYC Crash Data Visualization Dashboard
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Explore comprehensive crash data with interactive visualizations and insights
          </p>
          <p className="text-lg text-gray-600 mb-12">
            This dashboard provides an interactive platform to analyze NYC crash data,
            including filters, search capabilities, and dynamic visualizations to help
            understand patterns and trends in traffic incidents.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Link href="/explore">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow cursor-pointer transform hover:scale-105">
                <div className="text-4xl mb-4">📊</div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Explore Data
                </h2>
                <p className="text-gray-600">
                  Interactive dashboard with filters, search, and multiple visualizations
                </p>
              </div>
            </Link>

            <Link href="/report">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow cursor-pointer transform hover:scale-105">
                <div className="text-4xl mb-4">📄</div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Generate Dynamic Report
                </h2>
                <p className="text-gray-600">
                  Auto-generate comprehensive reports with statistics and insights
                </p>
              </div>
            </Link>

            <Link href="/about">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow cursor-pointer transform hover:scale-105">
                <div className="text-4xl mb-4">👥</div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  About the Team
                </h2>
                <p className="text-gray-600">
                  Learn about our team members and their contributions
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-12 text-sm text-gray-500">
            <p>Built with Next.js, React, Plotly.js, and TailwindCSS</p>
          </div>
        </div>
      </div>
    </div>
  );
}

