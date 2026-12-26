import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import {
  Package,
  CheckCircle,
  Inbox,
  Send,
  ArrowLeftRight,
  Trophy,
  RefreshCw,
  Store,
  PlusCircle,
  Target,
  History,
  Recycle,
  ArrowRight,
  UserCircle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function Dashboard() {
  const { user, token } = useAuth();

  const [stats, setStats] = useState({
    totalListings: 0,
    availableListings: 0,
    receivedRequests: 0,
    sentRequests: 0,
    acceptedRequests: 0,
    completedTransactions: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      setError('');

      const response = await axios.get(
        `${API_URL}/dashboard/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(response.data.stats);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load dashboard statistics.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchStats();
    }
  }, [token]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchStats();
  };

  const statCards = [
    {
      title: 'Total Listings',
      value: stats.totalListings,
      icon: Package,
      color: 'bg-blue-100 text-blue-700',
      description: 'Resources you have listed',
    },
    {
      title: 'Available Resources',
      value: stats.availableListings,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-700',
      description: 'Currently available listings',
    },
    {
      title: 'Received Requests',
      value: stats.receivedRequests,
      icon: Inbox,
      color: 'bg-orange-100 text-orange-700',
      description: 'Requests from other users',
    },
    {
      title: 'Sent Requests',
      value: stats.sentRequests,
      icon: Send,
      color: 'bg-purple-100 text-purple-700',
      description: 'Resources you have requested',
    },
    {
      title: 'Accepted Requests',
      value: stats.acceptedRequests,
      icon: ArrowLeftRight,
      color: 'bg-teal-100 text-teal-700',
      description: 'Accepted resource exchanges',
    },
    {
      title: 'Completed Transactions',
      value: stats.completedTransactions,
      icon: Trophy,
      color: 'bg-yellow-100 text-yellow-700',
      description: 'Successfully completed exchanges',
    },
  ];

  const quickActions = [
    {
      title: 'Explore Marketplace',
      description: 'Discover available resources.',
      icon: Store,
      link: '/marketplace',
      color: 'bg-green-100 text-green-700',
    },
    {
      title: 'List a Resource',
      description: 'Share unused materials.',
      icon: PlusCircle,
      link: '/resources/create',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Find Matches',
      description: 'Find resources that fit your needs.',
      icon: Target,
      link: '/matching',
      color: 'bg-purple-100 text-purple-700',
    },
    {
      title: 'Transaction History',
      description: 'Track your resource exchanges.',
      icon: History,
      link: '/transactions',
      color: 'bg-orange-100 text-orange-700',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf9] px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Welcome Header */}
        <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 p-7 text-white shadow-lg sm:p-10">

          <div className="flex flex-wrap items-center justify-between gap-6">

            <div>
              <div className="mb-3 flex items-center gap-2 text-green-100">
                <Recycle size={21} />
                <span className="text-sm font-semibold tracking-wide">
                  RECLAIM DASHBOARD
                </span>
              </div>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Welcome, {user?.name || 'User'}!
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-green-100 sm:text-base">
                Here's an overview of your ReClaim activity.
                Together, let's give unused resources a second life.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
              <div className="rounded-full bg-white/20 p-3">
                <UserCircle size={30} />
              </div>

              <div>
                <p className="font-bold">
                  {user?.name || 'ReClaim User'}
                </p>
                <p className="text-sm capitalize text-green-100">
                  {user?.role || 'Member'}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your Activity
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A summary of your resource recovery activities.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading || refreshing}
            className="flex items-center gap-2 rounded-xl border border-green-700 bg-white px-4 py-2.5 font-semibold text-green-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'animate-spin' : ''}
            />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>

        </div>

        {/* Error Message */}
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

        {/* Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <h3 className="mt-3 text-4xl font-extrabold text-gray-900">
                      {loading ? '...' : card.value}
                    </h3>
                  </div>

                  <div className={`rounded-2xl p-4 ${card.color}`}>
                    <Icon size={26} />
                  </div>

                </div>

                <p className="mt-4 text-xs text-gray-400">
                  {card.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* Quick Actions */}
        <div className="mb-10">

          <div className="mb-5">
            <h2 className="text-2xl font-bold text-gray-900">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Jump directly to the sections you use most.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.link}
                  className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                >

                  <div className="mb-4 flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${action.color}`}>
                      <Icon size={24} />
                    </div>

                    <ArrowRight
                      size={19}
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-green-700"
                    />
                  </div>

                  <h3 className="font-bold text-gray-900">
                    {action.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {action.description}
                  </p>

                </Link>
              );
            })}

          </div>
        </div>

        {/* Motivational Banner */}
        <div className="overflow-hidden rounded-2xl border border-green-100 bg-green-50 p-7 sm:p-8">

          <div className="flex flex-wrap items-center gap-5">

            <div className="rounded-2xl bg-green-100 p-4 text-green-700">
              <Recycle size={34} />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold text-green-900">
                Keep Resources in Circulation!
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-green-800">
                Every resource you share gives something unused a second life.
                Explore the marketplace, find useful matches, and complete
                meaningful exchanges with ReClaim.
              </p>
            </div>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Explore
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;