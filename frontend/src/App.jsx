
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import Inventory from "./pages/AdminInventory";
import BookRepair from "./pages/BookRepair";
import RepairTracking from "./pages/RepairTracking";
import AdminAppointments from "./pages/AdminAppointments";
import AssignTechnicians from "./pages/AssignTechnicians";
import MyJobs from "./pages/MyJobs";
import Profile from "./pages/Profile";

// Protect routes according to user role
function ProtectedRoute({ allowedRole, children }) {
  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("fixpointUser"));
  } catch {
    user = null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    const dashboardRoutes = {
      admin: "/admin/dashboard",
      technician: "/technician/dashboard",
      customer: "/dashboard",
    };

    return (
      <Navigate
        to={dashboardRoutes[user.role] || "/login"}
        replace
      />
    );
  }

  return children;
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/terms" element={<Terms />} />

        <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="customer">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/technician/dashboard"
        element={
          <ProtectedRoute allowedRole="technician">
            <TechnicianDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
      path="/admin/inventory"
      element={
        <ProtectedRoute allowedRole="admin">
          <Inventory />
        </ProtectedRoute>
      }
    />

    <Route path="/book-repair" element={
      <ProtectedRoute allowedRole="customer">
      <BookRepair />
      </ProtectedRoute>
      } 
      />

    <Route
  path="/repair-tracking"
  element={
    <ProtectedRoute allowedRole="customer">
      <RepairTracking />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/appointments"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminAppointments />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/technicians"
  element={
    <ProtectedRoute allowedRole="admin">
      <AssignTechnicians />
    </ProtectedRoute>
  }
/>

<Route
  path="/technician/jobs"
  element={
    <ProtectedRoute allowedRole="technician">
      <MyJobs />
    </ProtectedRoute>
  }
/>

{/* Admin Profile */}
<Route
  path="/admin/profile"
  element={
    <ProtectedRoute allowedRole="admin">
      <Profile />
    </ProtectedRoute>
  }
/>

{/* Technician Profile */}
<Route
  path="/technician/profile"
  element={
    <ProtectedRoute allowedRole="technician">
      <Profile />
    </ProtectedRoute>
  }
/>

{/* Customer Profile */}
<Route
  path="/profile"
  element={
    <ProtectedRoute allowedRole="customer">
      <Profile />
    </ProtectedRoute>
  }
/>


        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
