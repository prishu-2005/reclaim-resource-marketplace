import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  Recycle,
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Profile = () => {
  const { token, logout } = useAuth();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    role: '',
    phone: '',
    location: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile({
          name: response.data.user.name || '',
          email: response.data.user.email || '',
          role: response.data.user.role || '',
          phone: response.data.user.phone || '',
          location: response.data.user.location || '',
        });

      } catch (err) {
        if (err.response?.status === 401) {
          logout();
        } else {
          setError('Unable to load your profile. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token, logout]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage('');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    try {
      const response = await axios.put(
        `${API_URL}/profile`,
        {
          name: profile.name,
          phone: profile.phone,
          location: profile.location,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProfile((previous) => ({
        ...previous,
        ...response.data.user,
      }));

      setMessage('Your profile has been updated successfully!');

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update your profile. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-50';

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700';

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 size={36} className="mx-auto mb-4 animate-spin text-green-700" />
          <p className="font-medium text-gray-600">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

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
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Recycle size={36} />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-100">
                Account Settings
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                My Profile
              </h1>

              <p className="mt-2 text-sm text-green-50 sm:text-base">
                Manage your personal information and account details.
              </p>
            </div>
          </div>
        </div>

        {/* Profile Overview */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800">
              <User size={40} />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-extrabold text-gray-900">
                {profile.name || 'Your Name'}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {profile.email}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold capitalize text-green-800">
                  <BriefcaseBusiness size={14} />
                  {profile.role || 'Member'}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <ShieldCheck size={14} />
                  Registered Account
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <User size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update your details below.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">

            {/* Name */}
            <div>
              <label className={labelClass}>
                Full Name *
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={50}
                  required
                  placeholder="Enter your full name"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className={`${inputClass} cursor-not-allowed bg-gray-50 pl-11 text-gray-500`}
                />
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Your registered email address cannot be changed.
              </p>
            </div>

            {/* Phone */}
            <div>
              <label className={labelClass}>
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  maxLength={20}
                  placeholder="Enter your phone number"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className={labelClass}>
                Location
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="Example: Jalore, Rajasthan"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {/* Messages */}
            {message && (
              <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
                <CheckCircle size={20} className="shrink-0" />
                <p>{message}</p>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                <AlertCircle size={20} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Save Button */}
            <div className="border-t border-gray-100 pt-6">
              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-bold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    Save Profile Changes
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Your updated information will be saved to your ReClaim account.
              </p>
            </div>

          </form>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 rounded-2xl border border-green-100 bg-green-50 p-5 text-center">
          <p className="text-sm font-semibold text-green-900">
            Your account, your information.
          </p>

          <p className="mt-1 text-xs text-green-700">
            Keep your contact details updated so other community members can connect with you.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Profile;