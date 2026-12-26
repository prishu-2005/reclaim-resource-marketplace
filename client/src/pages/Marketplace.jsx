import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import {
  MapPin,
  Package,
  RefreshCw,
  Search,
  Filter,
  ArrowLeft,
  Recycle,
  ArrowRight,
  X,
  Leaf,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function Marketplace() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(`${API_URL}/resources`);
      setResources(response.data.resources || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load resources. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      resource.title?.toLowerCase().includes(searchText) ||
      resource.description?.toLowerCase().includes(searchText);

    const matchesCategory =
      category === '' || resource.category === category;

    const matchesLocation =
      location === '' ||
      resource.location?.toLowerCase().includes(location.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setLocation('');
  };

  const hasFilters = search || category || location;

  return (
    <div className="min-h-screen bg-[#f8faf9]">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 px-5 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Recycle size={17} />
              Sustainable Resource Marketplace
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Give Resources
              <br />
              A Second Life.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-green-50 md:text-lg">
              Discover reusable materials, connect with resource owners,
              and turn unused resources into valuable opportunities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl bg-white/15 px-5 py-3 backdrop-blur-sm">
                <p className="text-2xl font-bold">{resources.length}</p>
                <p className="text-sm text-green-100">Available Resources</p>
              </div>

              <div className="rounded-xl bg-white/15 px-5 py-3 backdrop-blur-sm">
                <p className="flex items-center gap-2 text-2xl font-bold">
                  <Leaf size={22} />
                  Reuse
                </p>
                <p className="text-sm text-green-100">Reduce Waste</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">

        {/* BACK AND REFRESH */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 transition hover:text-green-600"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          <button
            onClick={fetchResources}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 font-semibold text-green-800 shadow-sm transition hover:bg-green-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh Resources
          </button>

        </div>

        {/* SEARCH AND FILTERS */}
        <section className="mb-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-800">
              <Filter size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Find Your Resources
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Search and filter resources that match your needs.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* SEARCH */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search Resources
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-green-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-100">
                <Search size={19} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search by title or description"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent p-3 text-sm outline-none"
                />
              </div>
            </div>

            {/* CATEGORY */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
              >
                <option value="">All Categories</option>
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

            {/* LOCATION */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Location
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-green-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-100">
                <MapPin size={19} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  placeholder="Enter city or area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent p-3 text-sm outline-none"
                />
              </div>
            </div>

          </div>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-800"
            >
              <X size={16} />
              Clear all filters
            </button>
          )}

        </section>

        {/* SECTION HEADING */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
              Explore & Discover
            </p>

            <h2 className="text-2xl font-bold text-gray-800">
              Available Resources
            </h2>
          </div>

          {!loading && !error && (
            <p className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              {filteredResources.length} result(s)
            </p>
          )}

        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl bg-white py-20 text-center shadow-sm">
            <RefreshCw
              size={35}
              className="mx-auto mb-4 animate-spin text-green-700"
            />

            <p className="font-medium text-gray-600">
              Loading available resources...
            </p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">{error}</p>

            <button
              onClick={fetchResources}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY MARKETPLACE */}
        {!loading && !error && resources.length === 0 && (
          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
              <Package size={38} />
            </div>

            <h2 className="text-xl font-bold text-gray-800">
              No Resources Available Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Be the first to list a reusable resource and help give unused
              materials a second life.
            </p>

            <Link
              to="/resources/create"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              List a Resource
              <ArrowRight size={18} />
            </Link>

          </div>
        )}

        {/* NO FILTER MATCHES */}
        {!loading && !error && resources.length > 0 &&
          filteredResources.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

              <Search size={42} className="mx-auto mb-4 text-gray-400" />

              <h2 className="text-xl font-bold text-gray-800">
                No Matching Resources Found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or selecting different filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                Clear Filters
              </button>

            </div>
          )}

        {/* RESOURCE CARDS */}
        {!loading && !error && filteredResources.length > 0 && (

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredResources.map((resource) => (

              <Link
                key={resource._id}
                to={`/resources/${resource._id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
              >

                {/* CARD HEADER */}
                <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">

                  <div className="rounded-2xl bg-white/80 p-5 text-green-700 shadow-sm transition duration-300 group-hover:scale-110">
                    <Package size={45} />
                  </div>

                  <span className="absolute right-4 top-4 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
                    Available
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-6">

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold capitalize text-green-800">
                      {resource.category}
                    </span>

                    <span className="text-xs font-medium capitalize text-gray-500">
                      {resource.condition?.replace('_', ' ')}
                    </span>

                  </div>

                  <h3 className="mb-2 text-xl font-bold text-gray-800 transition group-hover:text-green-800">
                    {resource.title}
                  </h3>

                  <p className="mb-5 line-clamp-3 text-sm leading-6 text-gray-500">
                    {resource.description}
                  </p>

                  {/* RESOURCE DETAILS */}
                  <div className="mb-5 space-y-3">

                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Package size={18} className="text-green-700" />

                      <span>
                        <strong className="text-gray-800">
                          {resource.availableQuantity} {resource.unit}
                        </strong>
                        {' '}available
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <MapPin size={18} className="text-green-700" />

                      <span>{resource.location}</span>
                    </div>

                  </div>

                  {/* OWNER */}
                  <div className="mt-auto border-t border-gray-100 pt-4">

                    <p className="text-xs text-gray-400">
                      Listed by
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {resource.owner?.name || 'ReClaim User'}
                    </p>

                    <p className="text-xs capitalize text-gray-500">
                      {resource.owner?.role || ''}
                    </p>

                  </div>

                  {/* VIEW DETAILS */}
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">

                    <span className="text-sm font-bold text-green-700">
                      View Resource Details
                    </span>

                    <ArrowRight
                      size={19}
                      className="text-green-700 transition group-hover:translate-x-1"
                    />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}

      </main>
    </div>
  );
}

export default Marketplace;