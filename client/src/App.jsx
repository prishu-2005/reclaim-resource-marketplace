import { useState } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  Link,
} from 'react-router-dom';

import {
  Recycle,
  LayoutDashboard,
  Store,
  PlusCircle,
  Target,
  Inbox,
  Send,
  History,
  UserCircle,
  LogOut,
  Menu,
  X,
  Package,
} from 'lucide-react';

import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import CreateResource from './pages/CreateResource';
import Marketplace from './pages/Marketplace';
import ResourceDetails from './pages/ResourceDetails';
import ReceivedRequests from './pages/ReceivedRequests';
import SentRequests from './pages/SentRequests';
import Matching from './pages/Matching';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import MyResources from './pages/MyResources';

import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="p-10 text-center text-green-800">
        Checking authentication...
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const NavigationBar = () => {
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Marketplace', path: '/marketplace', icon: Store },
    { name: 'My Listings', path: '/my-listings', icon: Package },
    { name: 'Create Resource', path: '/resources/create', icon: PlusCircle },
    { name: 'Find Matches', path: '/matching', icon: Target },
    { name: 'Received', path: '/requests/received', icon: Inbox },
    { name: 'Sent Requests', path: '/requests/sent', icon: Send },
    { name: 'Transactions', path: '/transactions', icon: History },
    { name: 'Profile', path: '/profile', icon: UserCircle },
  ];

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <div className="rounded-xl bg-green-700 p-2 text-white">
              <Recycle size={25} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-green-800">
                ReClaim
              </h1>

              <p className="text-xs text-gray-500">
                Don't waste it. Reclaim its value.
              </p>
            </div>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-green-200 p-2 text-green-800 transition hover:bg-green-50 lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        <nav
          className={`${
            menuOpen ? 'mt-4 flex' : 'hidden'
          } flex-col gap-2 lg:mt-4 lg:flex lg:flex-row lg:flex-wrap lg:items-center`}
        >
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium transition lg:py-2 ${
                    isActive
                      ? 'bg-green-700 text-white'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
                  }`
                }
              >
                <Icon size={17} />
                {link.name}
              </NavLink>
            );
          })}

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-100 lg:py-2"
          >
            <LogOut size={17} />
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

const AppContent = () => {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {isAuthenticated && <NavigationBar />}

      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources/create"
          element={
            <ProtectedRoute>
              <CreateResource />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-listings"
          element={
            <ProtectedRoute>
              <MyResources />
            </ProtectedRoute>
          }
        />

        <Route
          path="/marketplace"
          element={
            <ProtectedRoute>
              <Marketplace />
            </ProtectedRoute>
          }
        />

        <Route
          path="/matching"
          element={
            <ProtectedRoute>
              <Matching />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources/:id"
          element={
            <ProtectedRoute>
              <ResourceDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests/received"
          element={
            <ProtectedRoute>
              <ReceivedRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests/sent"
          element={
            <ProtectedRoute>
              <SentRequests />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;