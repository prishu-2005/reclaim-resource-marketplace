import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  Package,
  MapPin,
  Calendar,
  RefreshCw,
  CheckCircle,
  History,
  Recycle,
  ArrowRight,
  UserCircle,
  Clock,
  Handshake,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function Transactions() {
  const { token, user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [completingId, setCompletingId] = useState(null);

  const fetchTransactions = async () => {
    try {
      setError('');

      const response = await axios.get(
        `${API_URL}/transactions`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTransactions(response.data.transactions || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load transaction history.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchTransactions();
    }
  }, [token]);

  const handleRefresh = () => {
    setRefreshing(true);
    setSuccess('');
    fetchTransactions();
  };

  const handleComplete = async (transactionId) => {
    const confirmed = window.confirm(
      'Have you actually completed this resource exchange?'
    );

    if (!confirmed) return;

    try {
      setCompletingId(transactionId);
      setError('');
      setSuccess('');

      const response = await axios.put(
        `${API_URL}/transactions/${transactionId}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(
        response.data.message || 'Transaction completed successfully!'
      );

      await fetchTransactions();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to complete transaction.'
      );
    } finally {
      setCompletingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const acceptedCount = transactions.filter(
    (transaction) => transaction.status === 'accepted'
  ).length;

  const completedCount = transactions.filter(
    (transaction) => transaction.status === 'completed'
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
            Loading transaction history...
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
                Transaction History
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-green-100 sm:text-base">
                Keep track of your accepted and completed resource exchanges.
                Every successful exchange helps reduce waste.
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 p-5 text-center backdrop-blur-sm">
              <History size={30} className="mx-auto mb-2" />
              <p className="text-3xl font-extrabold">
                {transactions.length}
              </p>
              <p className="text-xs text-green-100">
                Total Transactions
              </p>
            </div>

          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <Handshake size={23} />
              </div>
              <span className="text-3xl font-extrabold text-gray-900">
                {transactions.length}
              </span>
            </div>
            <p className="font-semibold text-gray-600">
              Total Transactions
            </p>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                <Clock size={23} />
              </div>
              <span className="text-3xl font-extrabold text-gray-900">
                {acceptedCount}
              </span>
            </div>
            <p className="font-semibold text-gray-600">
              Awaiting Completion
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <CheckCircle size={23} />
              </div>
              <span className="text-3xl font-extrabold text-gray-900">
                {completedCount}
              </span>
            </div>
            <p className="font-semibold text-gray-600">
              Completed Exchanges
            </p>
          </div>

        </div>

        {/* Notifications */}
        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            <CheckCircle size={21} className="shrink-0" />
            <p className="font-medium">{success}</p>
          </div>
        )}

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

        {/* Transactions Heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your Exchanges
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View the details and status of your resource exchanges.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl border border-green-700 bg-white px-4 py-2.5 font-semibold text-green-700 transition hover:bg-green-50 disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'animate-spin' : ''}
            />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>

        </div>

        {/* Empty State */}
        {transactions.length === 0 && !error ? (

          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <Package size={38} className="text-green-600" />
            </div>

            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              No Transactions Yet
            </h2>

            <p className="mx-auto mb-7 max-w-md text-gray-500">
              Your accepted and completed resource exchanges will appear here.
              Start exploring the marketplace to find useful resources.
            </p>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Explore Marketplace
              <ArrowRight size={18} />
            </Link>

          </div>

        ) : (

          /* Transaction Cards */
          <div className="space-y-5">

            {transactions.map((transaction) => {

              const isRequester =
                transaction.requester?._id?.toString() ===
                user?._id?.toString();

              const otherPerson = isRequester
                ? transaction.owner
                : transaction.requester;

              const isCompleted = transaction.status === 'completed';

              return (
                <div
                  key={transaction._id}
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
                            {transaction.resource?.title || 'Resource Unavailable'}
                          </h3>

                          <p className="mt-1 text-sm capitalize text-gray-500">
                            {transaction.resource?.category || 'Category unavailable'}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Transaction ID: {transaction._id}
                          </p>
                        </div>

                      </div>

                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold capitalize ${
                          isCompleted
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        <CheckCircle size={16} />
                        {transaction.status}
                      </span>

                    </div>

                    {/* Transaction Details */}
                    <div className="grid gap-5 rounded-2xl bg-gray-50 p-5 sm:grid-cols-2 lg:grid-cols-3">

                      <div className="flex items-start gap-3">
                        <Package size={20} className="mt-1 shrink-0 text-green-700" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Quantity
                          </p>
                          <p className="mt-1 font-bold text-gray-800">
                            {transaction.quantity} {transaction.resource?.unit || ''}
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
                            {transaction.resource?.location || 'Not available'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <UserCircle size={20} className="mt-1 shrink-0 text-green-700" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Your Role
                          </p>
                          <p className="mt-1 font-bold text-gray-800">
                            {isRequester ? 'Requester' : 'Resource Owner'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <UserCircle size={20} className="mt-1 shrink-0 text-green-700" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            {isRequester ? 'Resource Owner' : 'Requester'}
                          </p>
                          <p className="mt-1 font-bold text-gray-800">
                            {otherPerson?.name || 'Unknown User'}
                          </p>
                          <p className="mt-1 break-all text-xs text-gray-500">
                            {otherPerson?.email || ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar size={20} className="mt-1 shrink-0 text-green-700" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Last Updated
                          </p>
                          <p className="mt-1 font-bold text-gray-800">
                            {formatDate(transaction.updatedAt)}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Completion Action */}
                    {transaction.status === 'accepted' && (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-green-100 bg-green-50/70 p-5">

                        <div>
                          <p className="font-bold text-green-900">
                            Exchange in Progress
                          </p>
                          <p className="mt-1 text-sm text-green-800">
                            Confirm completion after the resource exchange has actually taken place.
                          </p>
                        </div>

                        <button
                          onClick={() => handleComplete(transaction._id)}
                          disabled={completingId === transaction._id}
                          className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <CheckCircle size={18} />
                          {completingId === transaction._id
                            ? 'Updating...'
                            : 'Mark as Completed'}
                        </button>

                      </div>
                    )}

                    {isCompleted && (
                      <div className="mt-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-blue-800">
                        <CheckCircle size={22} className="shrink-0" />
                        <div>
                          <p className="font-bold">
                            Resource Exchange Completed!
                          </p>
                          <p className="mt-1 text-sm">
                            This transaction has been successfully marked as completed.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-5">

                      <p className="text-sm text-gray-500">
                        <Calendar size={15} className="mr-2 inline" />
                        {formatDate(transaction.createdAt)}
                      </p>

                      {transaction.resource?._id ? (
                        <Link
                          to={`/resources/${transaction.resource._id}`}
                          className="inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
                        >
                          View Resource
                          <ArrowRight size={17} />
                        </Link>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Resource listing is no longer available.
                        </span>
                      )}

                    </div>

                  </div>
                </div>
              );
            })}

          </div>

        )}

        {/* Footer Banner */}
        <div className="mt-10 rounded-2xl bg-green-50 p-6 text-center">

          <Recycle size={30} className="mx-auto mb-3 text-green-700" />

          <h3 className="text-lg font-bold text-green-900">
            Every Exchange Makes a Difference
          </h3>

          <p className="mt-2 text-sm text-green-800">
            Together, we can build a more sustainable and resource-conscious future.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Transactions;