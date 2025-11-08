import { useState } from 'react';
import { Link } from 'react-router-dom';
import Home from './Home';
import HomeV2 from './HomeV2';

export default function DesignComparison() {
  const [activeVersion, setActiveVersion] = useState('v1');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Control Panel */}
      <div className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Design Comparison</h1>
              <p className="text-gray-600 text-sm mt-1">
                Currently viewing: <span className="font-semibold">{activeVersion.toUpperCase()}</span>
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setActiveVersion('v1')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeVersion === 'v1'
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Original Design (V1)
              </button>
              <button
                onClick={() => setActiveVersion('v2')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeVersion === 'v2'
                    ? 'bg-olive-dark text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                New Design (V2)
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">How to Switch:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                <strong>Edit `.env.local`:</strong> Change <code className="bg-white px-2 py-1 rounded">VITE_HOME_VERSION=v1</code> to <code className="bg-white px-2 py-1 rounded">VITE_HOME_VERSION=v2</code>
              </li>
              <li>
                <strong>On Production:</strong> Set the environment variable in Vercel or your deployment platform
              </li>
              <li>
                <strong>Instant Toggle:</strong> Update the env var and redeploy (no code changes needed)
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Design Preview */}
      <div className="bg-white">
        {activeVersion === 'v1' ? <Home /> : <HomeV2 />}
      </div>

      {/* Design Specs */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Design Specifications</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* V1 Specs */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="text-2xl font-bold text-primary mb-6">V1 - Original Design</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Color Palette</h4>
                <div className="flex gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded"></div>
                    <span className="text-sm">Primary (#0D7377)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-secondary rounded"></div>
                    <span className="text-sm">Secondary (#C4956B)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-accent rounded"></div>
                    <span className="text-sm">Accent (#FF6B35)</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Typography</h4>
                <p className="text-sm text-gray-600">Sans-serif (Inter)</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Layout</h4>
                <p className="text-sm text-gray-600">Dark overlay hero sections with icon cards and testimonials</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Style</h4>
                <p className="text-sm text-gray-600">Modern, clean, gradient-heavy with shadow effects</p>
              </div>
            </div>
          </div>

          {/* V2 Specs */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="text-2xl font-bold text-olive-dark mb-6">V2 - New Design</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Color Palette</h4>
                <div className="flex gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-olive-dark rounded"></div>
                    <span className="text-sm">Olive Dark (#556B4D)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-olive-medium rounded"></div>
                    <span className="text-sm">Olive (#8B9E7F)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-sage-light rounded"></div>
                    <span className="text-sm">Sage (#D4E4C1)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-tan rounded"></div>
                    <span className="text-sm">Tan (#C9B8A3)</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Typography</h4>
                <p className="text-sm text-gray-600">Serif (Playfair Display) for headlines, Sans-serif (Inter) for body</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Layout</h4>
                <p className="text-sm text-gray-600">Minimal, generously spaced with numbered steps and side-by-side content</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Style</h4>
                <p className="text-sm text-gray-600">Elegant, professional with subtle gradients and whitespace</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Ready to Choose?</h2>
          <p className="mb-6 opacity-90">
            Once you've decided on a design, update the environment variable and we can proceed with finalizing and deploying it.
          </p>
          <Link
            to="/"
            className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
