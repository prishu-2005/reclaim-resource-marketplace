import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Recycle,
  User,
  Mail,
  Lock,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'individual',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await register(formData);

      setSuccess('Account created successfully! Redirecting to login...');

      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4 py-10">

      <div className="w-full max-w-lg">

        {/* Logo */}
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-2xl font-extrabold text-green-800"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-700 text-white shadow-md">
              <Recycle size={26} />
            </div>
            ReClaim
          </Link>

          <p className="mt-2 text-sm text-gray-500">
            Reuse. Recover. Rebuild.
          </p>
        </div>

        {/* Registration Card */}
        <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-xl sm:p-9">

          <div className="mb-7 text-center">

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
              <UserRound size={30} className="text-green-700" />
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900">
              Join ReClaim
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Create your account and help give resources a second life.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-50">
                <User size={19} className="shrink-0 text-gray-400" />

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={50}
                  autoComplete="name"
                  required
                  className="w-full bg-transparent p-3.5 text-sm text-gray-800 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-50">
                <Mail size={19} className="shrink-0 text-gray-400" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="w-full bg-transparent p-3.5 text-sm text-gray-800 outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-50">
                <Lock size={19} className="shrink-0 text-gray-400" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  autoComplete="new-password"
                  required
                  className="w-full bg-transparent p-3.5 text-sm text-gray-800 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-gray-400 transition hover:text-green-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Use at least 8 characters for your password.
              </p>
            </div>

            {/* Account Type */}
            <div>
              <label
                className="mb-3 block text-sm font-semibold text-gray-700"
              >
                Choose Account Type
              </label>

              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, role: 'individual' })
                  }
                  className={`rounded-xl border p-4 text-left transition ${
                    formData.role === 'individual'
                      ? 'border-green-600 bg-green-50 ring-2 ring-green-100'
                      : 'border-gray-200 bg-white hover:border-green-300'
                  }`}
                >
                  <UserRound
                    size={23}
                    className={
                      formData.role === 'individual'
                        ? 'text-green-700'
                        : 'text-gray-400'
                    }
                  />

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    Individual
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    For personal use
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, role: 'business' })
                  }
                  className={`rounded-xl border p-4 text-left transition ${
                    formData.role === 'business'
                      ? 'border-green-600 bg-green-50 ring-2 ring-green-100'
                      : 'border-gray-200 bg-white hover:border-green-300'
                  }`}
                >
                  <Building2
                    size={23}
                    className={
                      formData.role === 'business'
                        ? 'text-green-700'
                        : 'text-gray-400'
                    }
                  />

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    Business
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    For organizations
                  </p>
                </button>

              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                role="status"
                className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-700"
              >
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 py-3.5 font-semibold text-white shadow-md transition hover:bg-green-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create My Account'}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-bold text-green-700 hover:text-green-800 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

        {/* Security Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck size={16} className="text-green-600" />
          Your account information is securely stored.
        </div>

      </div>
    </div>
  );
};

export default Register;