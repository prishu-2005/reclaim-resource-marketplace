import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  MapPin,
  Package,
  User,
  Tag,
  CheckCircle,
  Recycle,
  Leaf,
  Send,
  Clock,
  AlertCircle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function ResourceDetails() {
  const { id } = useParams();
  const { user, token } = useAuth();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState('');
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    const fetchResource = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(
          `${API_URL}/resources/${id}`
        );

        setResource(response.data.resource);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load resource details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const isOwner =
    resource?.owner?._id?.toString() === user?._id?.toString();

  const isAvailable =
    resource?.status === 'available' &&
    resource?.availableQuantity > 0;

  const handleRequest = async (event) => {
    event.preventDefault();

    setRequestSuccess('');
    setRequestError('');

    if (!quantity || Number(quantity) <= 0) {
      setRequestError('Please enter a valid quantity.');
      return;
    }

    if (Number(quantity) > resource.availableQuantity) {
      setRequestError(
        'Requested quantity exceeds available quantity.'
      );
      return;
    }

    try {
      setSubmitting(true);

      const response = await axios.post(
        `${API_URL}/requests`,
        {
          resourceId: resource._id,
          quantity: Number(quantity),
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequestSuccess(response.data.message);
      setQuantity('');
      setMessage('');

    } catch (err) {
      setRequestError(
        err.response?.data?.message ||
        'Unable to submit your request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8faf9]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-100 border-t-green-700"></div>
          <p className="font-medium text-gray-600">
            Loading resource details...
          </p>
        </div>
      </div>
    );
  }

  // ERROR STATE
  if (error || !resource) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8faf9] px-6">
        <div className="max-w-md rounded-2xl bg-white p-10 text-center shadow-sm">
          <AlertCircle
            size={48}
            className="mx-auto mb-4 text-red-500"
          />

          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Resource Not Found
          </h2>

          <p className="mb-6 text-gray-600">
            {error || 'This resource may no longer be available.'}
          </p>

          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            <ArrowLeft size={18} />
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* BACK BUTTON */}
        <Link
          to="/marketplace"
          className="mb-7 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
        >
          <ArrowLeft size={19} />
          Back to Marketplace
        </Link>

        {/* PAGE HEADER */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-green-800 to-emerald-600 p-7 text-white shadow-sm sm:p-9">

          <div className="mb-3 flex items-center gap-2 text-green-100">
            <Recycle size={21} />
            <span className="text-sm font-semibold uppercase tracking-wider">
              ReClaim Marketplace
            </span>
          </div>

          <h1 className="mb-2 text-3xl font-extrabold sm:text-4xl">
            Resource Details
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-green-50 sm:text-base">
            Discover reusable resources and help give valuable
            materials a second life.
          </p>

        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-7 lg:grid-cols-3">

          {/* RESOURCE INFORMATION */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md lg:col-span-2">

            {/* RESOURCE BANNER */}
            <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-green-100 to-emerald-50 sm:h-64">

              <div className="rounded-full bg-white/80 p-8 shadow-sm">
                <Package
                  size={85}
                  strokeWidth={1.4}
                  className="text-green-700"
                />
              </div>

              <div className="absolute right-5 top-5">
                <span
                  className={`rounded-full px-4 py-2 text-sm font-bold capitalize shadow-sm ${
                    isAvailable
                      ? 'bg-green-600 text-white'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>

            </div>

            <div className="p-6 sm:p-8">

              {/* CATEGORY AND CONDITION */}
              <div className="mb-5 flex flex-wrap items-center gap-3">

                <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold capitalize text-green-800">
                  {resource.category}
                </span>

                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold capitalize text-blue-800">
                  {resource.condition?.replace('_', ' ')}
                </span>

              </div>

              {/* TITLE */}
              <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {resource.title}
              </h2>

              {/* DESCRIPTION */}
              <div className="mb-8">
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-500">
                  About This Resource
                </h3>

                <p className="leading-7 text-gray-600">
                  {resource.description || 'No description provided.'}
                </p>
              </div>

              {/* RESOURCE INFORMATION */}
              <div className="grid gap-4 border-y border-gray-100 py-7 sm:grid-cols-2">

                <div className="flex items-start gap-4 rounded-xl bg-green-50 p-5">
                  <div className="rounded-lg bg-white p-3">
                    <Package className="text-green-700" size={22} />
                  </div>

                  <div>
                    <p className="mb-1 text-sm text-gray-500">
                      Total Quantity
                    </p>

                    <p className="text-lg font-bold text-gray-900">
                      {resource.quantity} {resource.unit}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-blue-50 p-5">
                  <div className="rounded-lg bg-white p-3">
                    <CheckCircle className="text-blue-700" size={22} />
                  </div>

                  <div>
                    <p className="mb-1 text-sm text-gray-500">
                      Available Quantity
                    </p>

                    <p className="text-lg font-bold text-gray-900">
                      {resource.availableQuantity} {resource.unit}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-orange-50 p-5">
                  <div className="rounded-lg bg-white p-3">
                    <MapPin className="text-orange-600" size={22} />
                  </div>

                  <div>
                    <p className="mb-1 text-sm text-gray-500">
                      Location
                    </p>

                    <p className="font-bold text-gray-900">
                      {resource.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-purple-50 p-5">
                  <div className="rounded-lg bg-white p-3">
                    <Tag className="text-purple-700" size={22} />
                  </div>

                  <div>
                    <p className="mb-1 text-sm text-gray-500">
                      Category
                    </p>

                    <p className="font-bold capitalize text-gray-900">
                      {resource.category}
                    </p>
                  </div>
                </div>

              </div>

              {/* RESOURCE OWNER */}
              <div className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-6">

                <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
                  <User size={20} className="text-green-700" />
                  Resource Owner
                </h3>

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                    <User size={27} className="text-green-700" />
                  </div>

                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {resource.owner?.name || 'ReClaim User'}
                    </p>

                    <p className="text-sm capitalize text-gray-500">
                      {resource.owner?.role || 'Member'}
                    </p>

                    {resource.owner?.location && (
                      <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                        <MapPin size={14} />
                        {resource.owner.location}
                      </p>
                    )}
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* REQUEST PANEL */}
          <div className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <div className="mb-6">

              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                <Send className="text-green-700" size={23} />
              </div>

              <h2 className="mb-2 text-xl font-extrabold text-gray-900">
                Request This Resource
              </h2>

              <p className="text-sm leading-6 text-gray-500">
                Need this resource? Send a request to its owner.
              </p>

            </div>

            {/* OWNER MESSAGE */}
            {isOwner ? (
              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-5">

                <AlertCircle
                  className="mb-2 text-yellow-700"
                  size={23}
                />

                <p className="font-bold text-yellow-900">
                  Your Own Listing
                </p>

                <p className="mt-1 text-sm leading-6 text-yellow-800">
                  You cannot request a resource that you have listed.
                </p>

              </div>

            ) : !isAvailable ? (
              <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                <AlertCircle
                  className="mb-2 text-red-600"
                  size={23}
                />

                <p className="font-bold text-red-800">
                  Resource Unavailable
                </p>

                <p className="mt-1 text-sm leading-6 text-red-700">
                  Sorry, this resource is currently unavailable.
                </p>

              </div>

            ) : (
              <form onSubmit={handleRequest}>

                {/* QUANTITY */}
                <div className="mb-5">

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Requested Quantity ({resource.unit})
                  </label>

                  <input
                    type="number"
                    min="0.01"
                    max={resource.availableQuantity}
                    step="any"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Enter quantity"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />

                  <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                    <Package size={13} />
                    Maximum: {resource.availableQuantity} {resource.unit}
                  </p>

                </div>

                {/* MESSAGE */}
                <div className="mb-5">

                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Message to Owner
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Explain why you need this resource..."
                    rows="4"
                    maxLength="500"
                    className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {message.length}/500 characters
                  </p>

                </div>

                {/* SUCCESS MESSAGE */}
                {requestSuccess && (
                  <div className="mb-4 flex gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                    <CheckCircle size={19} className="shrink-0" />
                    {requestSuccess}
                  </div>
                )}

                {/* ERROR MESSAGE */}
                {requestError && (
                  <div className="mb-4 flex gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                    <AlertCircle size={19} className="shrink-0" />
                    {requestError}
                  </div>
                )}

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-green-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={18} />

                  {submitting
                    ? 'Submitting Request...'
                    : 'Send Resource Request'}
                </button>

              </form>
            )}

            {/* INFORMATION */}
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-gray-50 p-4">

              <Clock
                size={19}
                className="mt-0.5 shrink-0 text-gray-500"
              />

              <p className="text-xs leading-5 text-gray-500">
                Your request will be sent to the resource owner.
                You can track its status from your Sent Requests page.
              </p>

            </div>

          </div>

        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-green-50 p-6 sm:flex-row">

          <div className="flex items-center gap-3">

            <div className="rounded-full bg-white p-3">
              <Leaf size={25} className="text-green-700" />
            </div>

            <div>
              <h3 className="font-bold text-green-900">
                Give Resources a Second Life
              </h3>

              <p className="text-sm text-green-700">
                Small actions can create a sustainable future.
              </p>
            </div>

          </div>

          <Link
            to="/marketplace"
            className="rounded-lg border border-green-700 px-5 py-3 text-sm font-bold text-green-800 transition hover:bg-green-700 hover:text-white"
          >
            Explore More Resources
          </Link>

        </div>

      </div>
    </div>
  );
}

export default ResourceDetails;