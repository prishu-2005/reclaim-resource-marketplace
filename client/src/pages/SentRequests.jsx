import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  Package,
  MapPin,
  Clock,
  RefreshCw,
  CheckCircle,
  XCircle,
  Hourglass,
  History,
  ArrowRight,
  Recycle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function SentRequests() {
  const { token } = useAuth();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchRequests = async () => {
    try {
      setError('');

      const response = await axios.get(
        `${API_URL}/requests/sent`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests(response.data.requests || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load your requests.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchRequests();
    }
  }, [token]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchRequests();
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';

      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';

      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';

      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle size={16} />;

      case 'rejected':
        return <XCircle size={16} />;

      case 'completed':
        return <CheckCircle size={16} />;

      default:
        return <Hourglass size={16} />;
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === 'pending'
  ).length;

  const acceptedCount = requests.filter(
    (request) => request.status === 'accepted'
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === 'rejected'
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === 'completed'
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8faf9]">
        <div className="text-center">
          <RefreshCw
            size={35}
            className="mx-auto mb-3 animate-spin text-green-700"
          />
          <p className="font-medium text-gray-600">
            Loading your requests...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 p-7 text-white shadow-lg sm:p-10">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div>
              <div className="mb-3 flex items-center gap-2 text-green-100">
                <Recycle size={21} />
                <span className="text-sm font-semibold tracking-wide">
                  RECLAIM ACTIVITY
                </span>
              </div>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                My Sent Requests
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-green-100 sm:text-base">
                Keep track of the resources you've requested and
                monitor their progress.
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 p-5 text-center backdrop-blur-sm">
              <Package size={30} className="mx-auto mb-2" />
              <p className="text-3xl font-extrabold">
                {requests.length}
              </p>
              <p className="text-xs text-green-100">
                Total Requests
              </p>
            </div>

          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                <Hourglass size={21} />
              </div>
              <span className="text-2xl font-extrabold text-gray-900">
                {pendingCount}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600">
              Pending
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <CheckCircle size={21} />
              </div>
              <span className="text-2xl font-extrabold text-gray-900">
                {acceptedCount}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600">
              Accepted
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-red-100 p-3 text-red-700">
                <XCircle size={21} />
              </div>
              <span className="text-2xl font-extrabold text-gray-900">
                {rejectedCount}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600">
              Rejected
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <History size={21} />
              </div>
              <span className="text-2xl font-extrabold text-gray-900">
                {completedCount}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600">
              Completed
            </p>
          </div>

        </div>

        {/* Request List Heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Request History
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              All resources you've requested from other users.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl border border-green-700 bg-white px-4 py-2.5 font-semibold text-green-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'animate-spin' : ''}
            />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <p>{error}</p>

            <button
              onClick={handleRefresh}
              className="font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {requests.length === 0 && !error ? (

          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <Package size={38} className="text-green-600" />
            </div>

            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              No Requests Yet
            </h2>

            <p className="mx-auto mb-7 max-w-md text-gray-500">
              You haven't requested any resources yet.
              Explore the marketplace and find materials that
              can be useful to you.
            </p>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800"
            >
              Explore Marketplace
              <ArrowRight size={18} />
            </Link>

          </div>

        ) : (

          /* Request Cards */
          <div className="space-y-5">

            {requests.map((request) => (

              <div
                key={request._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="p-5 sm:p-7">

                  {/* Card Header */}
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4">

                    <div className="flex items-start gap-4">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                        <Package size={27} />
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {request.resource?.title || 'Resource Unavailable'}
                        </h3>

                        <p className="mt-1 text-sm capitalize text-gray-500">
                          {request.resource?.category || 'Category unavailable'}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Request ID: {request._id}
                        </p>
                      </div>

                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(request.status)}`}
                    >
                      {getStatusIcon(request.status)}
                      {request.status}
                    </span>

                  </div>

                  {/* Details */}
                  <div className="grid gap-5 rounded-2xl bg-gray-50 p-5 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="flex items-start gap-3">
                      <Package size={20} className="mt-1 shrink-0 text-green-700" />

                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Requested Quantity
                        </p>
                        <p className="mt-1 font-bold text-gray-800">
                          {request.quantity} {request.resource?.unit || ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="mt-1 shrink-0 text-green-700" />

                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Resource Location
                        </p>
                        <p className="mt-1 font-bold text-gray-800">
                          {request.resource?.location || 'Not available'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock size={20} className="mt-1 shrink-0 text-green-700" />

                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Resource Owner
                        </p>
                        <p className="mt-1 font-bold text-gray-800">
                          {request.owner?.name || 'Unknown Owner'}
                        </p>
                        <p className="mt-1 break-all text-xs text-gray-500">
                          {request.owner?.email || ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <History size={20} className="mt-1 shrink-0 text-green-700" />

                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Request Date
                        </p>
                        <p className="mt-1 font-bold text-gray-800">
                          {request.createdAt
                            ? new Date(request.createdAt).toLocaleDateString()
                            : 'Not available'}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Message */}
                  {request.message && (
                    <div className="mt-5 rounded-xl border border-green-100 bg-green-50/70 p-4">

                      <p className="mb-2 text-sm font-bold text-green-900">
                        Your Message to the Owner
                      </p>

                      <p className="text-sm leading-relaxed text-gray-700">
                        {request.message}
                      </p>

                    </div>
                  )}

                  {/* Status Information */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                    <p className="text-sm text-gray-500">
                      {request.status === 'pending' &&
                        'Your request is waiting for the resource owner to respond.'}

                      {request.status === 'accepted' &&
                        'Your request has been accepted by the resource owner.'}

                      {request.status === 'rejected' &&
                        'The resource owner has rejected this request.'}

                      {request.status === 'completed' &&
                        'This resource exchange has been marked as completed.'}
                    </p>

                    {request.resource?._id && (
                      <Link
                        to={`/resources/${request.resource._id}`}
                        className="inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
                      >
                        View Resource
                        <ArrowRight size={17} />
                      </Link>
                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* Footer Banner */}
        <div className="mt-10 rounded-2xl bg-green-50 p-6 text-center">

          <Recycle size={30} className="mx-auto mb-3 text-green-700" />

          <h3 className="text-lg font-bold text-green-900">
            Every Resource Deserves a Second Life
          </h3>

          <p className="mt-2 text-sm text-green-800">
            Thank you for being part of the ReClaim resource recovery community.
          </p>

        </div>

      </div>
    </div>
  );
}

export default SentRequests;