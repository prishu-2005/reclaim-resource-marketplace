import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Recycle,
  ArrowLeft,
  PackagePlus,
  MapPin,
  Layers,
  Scale,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialFormData = {
  title: '',
  description: '',
  category: 'plastic',
  quantity: '',
  unit: 'kg',
  condition: 'good',
  location: '',
};

const CreateResource = () => {
  const { token } = useAuth();

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(
        `${API_URL}/resources`,
        {
          ...formData,
          quantity: Number(formData.quantity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess('Your resource has been successfully listed!');
      setFormData({ ...initialFormData });

      console.log('Created resource:', response.data.resource);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create resource. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-50';

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700';

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Back Navigation */}
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Hero Header */}
        <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-800 to-emerald-600 p-7 text-white shadow-lg sm:p-10">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Recycle size={36} />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-100">
                Share • Reuse • Recover
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                List a Resource
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                Turn unused materials into valuable resources. Share what
                you have and help someone else put it to good use.
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          {/* Card Heading */}
          <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <PackagePlus size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Resource Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Fill in the details below to publish your listing.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 p-6 sm:p-8">

            {/* Section 1 */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <Layers size={19} className="text-green-700" />
                <h3 className="font-bold text-gray-900">
                  Basic Details
                </h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>
                    Resource Name *
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Example: Used Plastic Bottles"
                    minLength={3}
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Description *
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the resource, its condition and possible uses..."
                    minLength={10}
                    maxLength={1000}
                    rows={4}
                    required
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-2 text-right text-xs text-gray-400">
                    {formData.description.length}/1000 characters
                  </p>
                </div>

                <div>
                  <label className={labelClass}>
                    Resource Category *
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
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
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Section 2 */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <Scale size={19} className="text-green-700" />
                <h3 className="font-bold text-gray-900">
                  Quantity & Condition
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Available Quantity *
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    min="0.01"
                    step="any"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Measurement Unit *
                  </label>

                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="tonnes">Tonnes</option>
                    <option value="pieces">Pieces</option>
                    <option value="litres">Litres</option>
                    <option value="boxes">Boxes</option>
                    <option value="metres">Metres</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Resource Condition *
                  </label>

                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="new">New</option>
                    <option value="good">Good</option>
                    <option value="usable">Usable</option>
                    <option value="needs_repair">Needs Repair</option>
                  </select>

                  <p className="mt-2 text-xs text-gray-400">
                    Select the condition that best describes your resource.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Section 3 */}
            <section>
              <div className="mb-5 flex items-center gap-2">
                <MapPin size={19} className="text-green-700" />
                <h3 className="font-bold text-gray-900">
                  Pickup Location
                </h3>
              </div>

              <div>
                <label className={labelClass}>
                  Resource Location *
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Example: Jalore, Rajasthan"
                  maxLength={100}
                  required
                  className={inputClass}
                />

                <p className="mt-2 text-xs text-gray-400">
                  Enter the city or area where this resource is available.
                </p>
              </div>
            </section>

            {/* Messages */}
            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={20} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                <CheckCircle size={20} className="shrink-0" />
                <p>{success}</p>
              </div>
            )}

            {/* Submit */}
            <div className="border-t border-gray-100 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-bold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Publishing Resource...
                  </>
                ) : (
                  <>
                    <PackagePlus size={20} />
                    Publish Resource
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                By publishing, your resource will become visible in the ReClaim marketplace.
              </p>
            </div>

          </form>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 rounded-2xl border border-green-100 bg-green-50 p-5 text-center">
          <p className="text-sm font-semibold text-green-900">
            Every resource deserves a second chance.
          </p>
          <p className="mt-1 text-xs text-green-700">
            Thank you for helping build a more sustainable community.
          </p>
        </div>

      </div>
    </div>
  );
};

export default CreateResource;