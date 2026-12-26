import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  RefreshCw,
  Inbox,
  User,
  CalendarDays,
  MessageSquare,
  AlertCircle,
  Check,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function ReceivedRequests() {
  const { token } = useAuth();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [processingId, setProcessingId] = useState('');

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(
        `${API_URL}/requests/received`,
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
        'Unable to load received requests.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchRequests();
    }
  }, [token]);

  const handleRequestAction = async (requestId, action) => {
    try {
      setProcessingId(requestId);
      setMessage('');
      setError('');

      const response = await axios.put(
        `${API_URL}/requests/${requestId}/${action}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);

      await fetchRequests();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        `Unable to ${action} this request.`
      );
    } finally {
      setProcessingId('');
    }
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
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8faf9]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-100 border-t-green-700"></div>
          <p className="font-medium text-gray-600">
            Loading received requests...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* BACK BUTTON */}
        <Link
          to="/dashboard"
          className="mb-7 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
        >
          <ArrowLeft size={19} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-green-800 to-emerald-600 p-7 text-white shadow-sm sm:p-9">

          <div className="mb-3 flex items-center gap-2 text-green-100">
            <Inbox size={22} />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Request Management
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <h1 className="mb-2 text-3xl font-extrabold sm:text-4xl">
                Received Requests
              </h1>

              <p className="max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                Review requests from people interested in your resources.
                Accept genuine requests and help materials find a new purpose.
              </p>
            </div>

            <button
              onClick={fetchRequests}
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-green-800 transition hover:bg-green-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

          </div>
        </div>

        {/* STATISTICS */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100">
              <Clock className="text-yellow-700" size={22} />
            </div>

            <p className="text-sm font-medium text-gray-500">
              Pending Requests
            </p>

            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100">
              <CheckCircle className="text-green-700" size={22} />
            </div>

            <p className="text-sm font-medium text-gray-500">
              Accepted Requests
            </p>

            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {acceptedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-100">
              <XCircle className="text-red-600" size={22} />
            </div>

            <p className="text-sm font-medium text-gray-500">
              Rejected Requests
            </p>

            <p className="mt-1 text-3xl font-extrabold text-gray-900">
              {rejectedCount}
            </p>
          </div>

        </div>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800">
            <CheckCircle size={20} />
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* SECTION HEADER */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              All Requests
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {requests.length} request{requests.length !== 1 ? 's' : ''} received
            </p>
          </div>
        </div>

        {/* EMPTY STATE */}
        {requests.length === 0 ? (

          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-14 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <Package size={38} className="text-green-700" />
            </div>

            <h2 className="mb-2 text-xl font-bold text-gray-900">
              No Requests Yet
            </h2>

            <p className="mx-auto mb-7 max-w-md text-sm leading-6 text-gray-500">
              You haven't received any resource requests yet.
              Once someone requests one of your listings, it will appear here.
            </p>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-bold text-white transition hover:bg-green-800"
            >
              <Package size={18} />
              Explore Marketplace
            </Link>

          </div>

        ) : (

          /* REQUEST CARDS */
          <div className="space-y-5">

            {requests.map((request) => (

              <div
                key={request._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >

                <div className="p-5 sm:p-7">

                  {/* RESOURCE TITLE AND STATUS */}
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4">

                    <div className="flex items-start gap-4">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100">
                        <Package className="text-green-700" size={24} />
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold text-gray-900">
                          {request.resource?.title || 'Resource'}
                        </h3>

                        <p className="mt-1 text-sm capitalize text-gray-500">
                          {request.resource?.category || 'Category unavailable'}
                        </p>
                      </div>

                    </div>

                    <span
                      className={`rounded-full border px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(request.status)}`}
                    >
                      {request.status}
                    </span>

                  </div>

                  {/* DETAILS */}
                  <div className="grid gap-5 border-y border-gray-100 py-6 sm:grid-cols-2">

                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-green-50 p-2">
                        <Package className="text-green-700" size={20} />
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">
                          Requested Quantity
                        </p>

                        <p className="mt-1 font-bold text-gray-900">
                          {request.quantity} {request.resource?.unit || ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-blue-50 p-2">
                        <MapPin className="text-blue-700" size={20} />
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">
                          Resource Location
                        </p>

                        <p className="mt-1 font-bold text-gray-900">
                          {request.resource?.location || 'Not available'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-purple-50 p-2">
                        <User className="text-purple-700" size={20} />
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">
                          Requested By
                        </p>

                        <p className="mt-1 font-bold text-gray-900">
                          {request.requester?.name || 'Unknown User'}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {request.requester?.email || ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-orange-50 p-2">
                        <CalendarDays className="text-orange-600" size={20} />
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">
                          Request Date
                        </p>

                        <p className="mt-1 font-bold text-gray-900">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* REQUESTER MESSAGE */}
                  {request.message && (
                    <div className="mt-5 rounded-xl bg-gray-50 p-5">

                      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-800">
                        <MessageSquare size={17} className="text-green-700" />
                        Message from Requester
                      </p>

                      <p className="text-sm leading-6 text-gray-600">
                        {request.message}
                      </p>

                    </div>
                  )}

                  {/* ACTION BUTTONS */}
                  {request.status === 'pending' && (

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                      <button
                        onClick={() => handleRequestAction(request._id, 'accept')}
                        disabled={processingId === request._id}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3.5 font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <CheckCircle size={19} />

                        {processingId === request._id
                          ? 'Processing...'
                          : 'Accept Request'}
                      </button>

                      <button
                        onClick={() => handleRequestAction(request._id, 'reject')}
                        disabled={processingId === request._id}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3.5 font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <XCircle size={19} />
                        Reject Request
                      </button>

                    </div>

                  )}

                  {/* ACCEPTED / REJECTED / COMPLETED INFORMATION */}
                  {request.status !== 'pending' && (
                    <div className="mt-5 flex items-center gap-2 rounded-xl bg-gray-50 p-4 text-sm font-medium text-gray-600">

                      {request.status === 'accepted' ? (
                        <>
                          <CheckCircle size={19} className="text-green-600" />
                          This request has been accepted.
                        </>
                      ) : request.status === 'rejected' ? (
                        <>
                          <XCircle size={19} className="text-red-600" />
                          This request has been rejected.
                        </>
                      ) : (
                        <>
                          <Check size={19} className="text-blue-600" />
                          This transaction has been completed.
                        </>
                      )}

                    </div>
                  )}

                </div>

              </div>

            ))}

          </div>

        )}

        {/* FOOTER BANNER */}
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-green-50 p-6 text-center sm:flex-row sm:text-left">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
            <CheckCircle size={25} className="text-green-700" />
          </div>

          <div>
            <h3 className="font-bold text-green-900">
              Every Accepted Request Makes a Difference
            </h3>

            <p className="mt-1 text-sm text-green-700">
              Help useful resources stay in circulation instead of going to waste.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ReceivedRequests;