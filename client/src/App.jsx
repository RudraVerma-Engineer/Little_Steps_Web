import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import CenterDetails from "./pages/CenterDetails";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import ParentDashboard from "./pages/parent/ParentDashboard";
import MyBookings from "./pages/parent/MyBookings";
import MyChildren from "./pages/parent/MyChildren";

import ProviderDashboard from "./pages/provider/ProviderDashboard";
import ProviderCenters from "./pages/provider/ProviderCenters";
import ProviderBookings from "./pages/provider/ProviderBookings";
import ProviderVerification from "./pages/provider/ProviderVerification";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProviders from "./pages/admin/AdminProviders";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCenters from "./pages/admin/AdminCenters";
import AdminBookings from "./pages/admin/AdminBookings";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/search" element={<Search />} />
          <Route path="/centers/:id" element={<CenterDetails />} />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />

          {/* Parent */}
          <Route path="/parent/dashboard" element={<ProtectedRoute roles={["parent"]}><ParentDashboard /></ProtectedRoute>} />
          <Route path="/parent/bookings" element={<ProtectedRoute roles={["parent"]}><MyBookings /></ProtectedRoute>} />
          <Route path="/parent/children" element={<ProtectedRoute roles={["parent"]}><MyChildren /></ProtectedRoute>} />
          <Route path="/parent/profile" element={<ProtectedRoute roles={["parent"]}><Profile /></ProtectedRoute>} />

          {/* Provider */}
          <Route path="/provider/dashboard" element={<ProtectedRoute roles={["provider"]}><ProviderDashboard /></ProtectedRoute>} />
          <Route path="/provider/centers" element={<ProtectedRoute roles={["provider"]}><ProviderCenters /></ProtectedRoute>} />
          <Route path="/provider/bookings" element={<ProtectedRoute roles={["provider"]}><ProviderBookings /></ProtectedRoute>} />
          <Route path="/provider/verification" element={<ProtectedRoute roles={["provider"]}><ProviderVerification /></ProtectedRoute>} />
          <Route path="/provider/profile" element={<ProtectedRoute roles={["provider"]}><Profile /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/providers" element={<ProtectedRoute roles={["admin"]}><AdminProviders /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/centers" element={<ProtectedRoute roles={["admin"]}><AdminCenters /></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute roles={["admin"]}><AdminBookings /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
