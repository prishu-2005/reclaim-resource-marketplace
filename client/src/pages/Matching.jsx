import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Search,
  MapPin,
  Package,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function Matching() {
  const { token } = useAuth();

  const [preferences, setPreferences] = useState({
    category: '',
    location: '',
    quantity: '',
    condition: '',
  });

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleChange = (event) => {
    setPreferences({
      ...preferences,
      [event.target.name]: event.target.value,
    });
  };

  const findMatches = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError('');
    setSearched(false);

    try {
      const response = await axios.post(
        `${API_URL}/matching`,
        {
          category: preferences.category,
          location: preferences.location,
          quantity: preferences.quantity
            ? Number(preferences.quantity)
            : undefined,
          condition: preferences.condition,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMatches(response.data.matches);
      setSearched(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to find matching resources.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-green-700">
            <Sparkles size={22} />
            <span className="font-semibold">Smart Resource Matching</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Find Resources for Your Needs
          </h1>

          <p className="mt-2 text-slate-600">
            Tell us what you need. ReClaim will rank available resources
            according to your preferences.
          </p>
        </div>

        <form
          onSubmit={findMatches}
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            Your Requirements
          </h2>

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Resource Category
              </label>

              <select
                name="category"
                value={preferences.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 p-3"
              >
                <option value="">Any category</option>
                <option value="electronics">Electronics</option>
                <option value="furniture">Furniture</option>
                <option value="textiles">Textiles</option>
                <option value="plastic">Plastic</option>
                <option value="metal">Metal</option>
                <option value="wood">Wood</option>
                <option value="paper">Paper</option>
                <option value="construction">Construction</option>
                <option value="packaging">Packaging</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Preferred Location
              </label>

              <input
                type="text"
                name="location"
                value={preferences.location}
                onChange={handleChange}
                placeholder="e.g. Jalore"
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Required Quantity
              </label>

              <input
                type="number"
                name="quantity"
                value={preferences.quantity}
                onChange={handleChange}
                min="0.01"
                step="any"
                placeholder="e.g. 5"
                className="w-full rounded-lg border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Preferred Condition
              </label>

              <select
                name="condition"
                value={preferences.condition}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 p-3"
              >
                <option value="">Any condition</option>
                <option value="new">New</option>
                <option value="good">Good</option>
                <option value="usable">Usable</option>
                <option value="needs_repair">Needs Repair</option>
              </select>
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
          >
            <Search size={18} />
            {loading ? 'Finding Matches...' : 'Find Matches'}
          </button>
        </form>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {searched && (
          <div>
            <h2 className="mb-5 text-2xl font-bold text-slate-900">
              Matching Resources ({matches.length})
            </h2>

            {matches.length === 0 ? (
              <div className="rounded-xl bg-white p-8 text-center text-slate-600">
                No matching resources found. Try changing your requirements.
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">

                {matches.map((resource) => (
                  <div
                    key={resource._id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold capitalize text-slate-900">
                        {resource.title}
                      </h3>

                      <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-800">
                        {resource.matchScore}% Match
                      </span>
                    </div>

                    <p className="mb-4 text-sm text-slate-600">
                      {resource.description}
                    </p>

                    <div className="space-y-2 text-sm text-slate-700">
                      <p className="flex items-center gap-2">
                        <Package size={16} />
                        <span className="capitalize">
                          {resource.category}
                        </span>
                      </p>

                      <p className="flex items-center gap-2">
                        <MapPin size={16} />
                        {resource.location}
                      </p>

                      <p>
                        Available: {resource.availableQuantity} {resource.unit}
                      </p>

                      <p className="capitalize">
                        Condition: {resource.condition.replace('_', ' ')}
                      </p>

                      <p>
                        Owner: {resource.owner?.name || 'Unknown'}
                      </p>
                    </div>

                    <Link
                      to={`/resources/${resource._id}`}
                      className="mt-5 block rounded-lg bg-green-700 px-4 py-3 text-center font-semibold text-white hover:bg-green-800"
                    >
                      View Resource
                    </Link>
                  </div>
                ))}

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default Matching;