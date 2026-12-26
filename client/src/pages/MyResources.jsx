
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Package,
  PlusCircle,
  MapPin,
  Edit,
  Trash2,
  X,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const categories = [
  'electronics',
  'furniture',
  'textiles',
  'plastic',
  'metal',
  'wood',
  'paper',
  'construction',
  'packaging',
  'other',
];

const units = ['kg', 'tonnes', 'pieces', 'litres', 'boxes', 'metres'];

const conditions = ['new', 'good', 'usable', 'needs_repair'];

function MyResources() {
  const { token } = useAuth();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    category: 'plastic',
    quantity: '',
    unit: 'kg',
    condition: 'good',
    location: '',
  });

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(
        `${API_URL}/resources/my-listings`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResources(response.data.resources || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load your listings.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [token]);

  const startEditing = (resource) => {
    setEditingId(resource._id);

    setEditForm({
      title: resource.title || '',
      description: resource.description || '',
      category: resource.category || 'other',
      quantity: resource.quantity ?? '',
      unit: resource.unit || 'kg',
      condition: resource.condition || 'good',
      location: resource.location || '',
    });

    setError('');
    setSuccess('');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setError('');
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    try {
      setError('');
      setSuccess('');

      const response = await axios.put(
        `${API_URL}/resources/${editingId}`,
        {
          ...editForm,
          quantity: Number(editForm.quantity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(response.data.message || 'Resource updated successfully!');
      setEditingId(null);

      await fetchResources();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to update this resource.'
      );
    }
  };

  const handleDelete = async (resourceId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this resource listing? This action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      const response = await axios.delete(
        `${API_URL}/resources/${resourceId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(response.data.message || 'Resource deleted successfully!');

      setResources((previous) =>
        previous.filter((resource) => resource._id !== resourceId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete this resource.'
      );
    }
  };

  const availableCount = resources.filter(
    (resource) =>
      resource.status === 'available' && resource.availableQuantity > 0
  ).length;

  const unavailableCount = resources.length - availableCount;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-800 to-emerald-600 p-7 text-white shadow-lg sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-100">
                Manage your resources
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                My Listings
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                Keep track of the resources you have shared with the ReClaim
                community. Update or remove your listings whenever needed.
              </p>
            </div>

            <Link
              to="/resources/create"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-green-800 shadow transition hover:bg-green-50"
            >
              <PlusCircle size={20} />
              Add Resource
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <Package size={22} />
            </div>
            <p className="text-sm font-medium text-gray-500">Total Listings</p>
            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {resources.length}
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle size={22} />
            </div>
            <p className="text-sm font-medium text-gray-500">Available</p>
            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {availableCount}
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
              <AlertCircle size={22} />
            </div>
            <p className="text-sm font-medium text-gray-500">Unavailable</p>
            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {unavailableCount}
            </p>
          </div>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
            <CheckCircle size={19} />
            {success}
          </div>
        )}

        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {/* Section Heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Your Resources
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage all your listed resources in one place.
            </p>
          </div>

          <button
            onClick={fetchResources}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-sm">
            <RefreshCw className="mx-auto mb-4 animate-spin text-green-700" size={32} />
            <p className="font-medium text-gray-600">
              Loading your listings...
            </p>
          </div>
        ) : resources.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-green-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <Package size={32} />
            </div>

            <h3 className="text-xl font-bold text-gray-900">
              No listings yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You haven't listed any resources yet. Add your first resource
              and give it a second life.
            </p>

            <Link
              to="/resources/create"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              <PlusCircle size={19} />
              Create Your First Listing
            </Link>
          </div>
        ) : (
          /* Resource Cards */
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {resources.map((resource) => (
              <div
                key={resource._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {editingId === resource._id ? (
                  /* Edit Form */
                  <form onSubmit={handleUpdate} className="p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900">
                        Edit Listing
                      </h3>

                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Inline Error Message */}
                    {error && (
                      <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        <AlertCircle size={18} className="mt-0.5 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="space-y-3">
                      <input
                        name="title"
                        value={editForm.title}
                        onChange={handleEditChange}
                        placeholder="Resource title"
                        required
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
                      />

                      <textarea
                        name="description"
                        value={editForm.description}
                        onChange={handleEditChange}
                        placeholder="Description"
                        rows="3"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
                      />

                      <select
                        name="category"
                        value={editForm.category}
                        onChange={handleEditChange}
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-2 gap-3">
                        <input
                          name="quantity"
                          type="number"
                          min="0.01"
                          step="any"
                          value={editForm.quantity}
                          onChange={handleEditChange}
                          required
                          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                          placeholder="Quantity"
                        />

                        <select
                          name="unit"
                          value={editForm.unit}
                          onChange={handleEditChange}
                          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                        >
                          {units.map((unit) => (
                            <option key={unit} value={unit}>
                              {unit}
                            </option>
                          ))}
                        </select>
                      </div>

                      <select
                        name="condition"
                        value={editForm.condition}
                        onChange={handleEditChange}
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                      >
                        {conditions.map((condition) => (
                          <option key={condition} value={condition}>
                            {condition.replace('_', ' ')}
                          </option>
                        ))}
                      </select>

                      <input
                        name="location"
                        value={editForm.location}
                        onChange={handleEditChange}
                        placeholder="Location"
                        required
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="mt-5 flex gap-2">
                      <button
                        type="submit"
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
                      >
                        <Save size={17} />
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                          <Package size={25} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-lg font-bold text-gray-900">
                            {resource.title}
                          </h3>
                          <p className="text-xs capitalize text-gray-500">
                            {resource.category}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold capitalize ${
                          resource.status === 'available' &&
                          resource.availableQuantity > 0
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {resource.status === 'available' &&
                        resource.availableQuantity > 0
                          ? 'Available'
                          : 'Unavailable'}
                      </span>
                    </div>

                    <div className="space-y-4 p-5">
                      <p className="min-h-10 text-sm leading-6 text-gray-600">
                        {resource.description || 'No description provided.'}
                      </p>

                      <div className="rounded-xl bg-green-50 p-4">
                        <p className="text-xs font-medium text-green-700">
                          Available Quantity
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-green-900">
                          {resource.availableQuantity} {resource.unit}
                        </p>

                        <p className="mt-1 text-xs text-green-700">
                          Originally listed: {resource.quantity} {resource.unit}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-gray-500">Condition</span>
                        <span className="font-semibold capitalize text-gray-800">
                          {(resource.condition || '').replace('_', ' ')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={17} className="shrink-0 text-green-700" />
                        <span>{resource.location}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                        <Link
                          to={`/resources/${resource._id}`}
                          className="rounded-lg border border-green-200 px-3 py-2.5 text-center text-sm font-semibold text-green-800 transition hover:bg-green-50"
                        >
                          View Details
                        </Link>

                        <button
                          onClick={() => startEditing(resource)}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                        >
                          <Edit size={16} />
                          Edit
                        </button>
                      </div>

                      <button
                        onClick={() => handleDelete(resource._id)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                        Delete Listing
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyResources;
