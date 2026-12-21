import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import api from "./services/api";
import EmployeeProfile from "./pages/EmployeeProfile";

function App() {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await api.get("me/");
          setUser(res.data);
        } catch (err) {
          setUser(null);
        }
      }
    };
    fetchUser();
  }, [token]);

  if (token && user === null) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login setUser={setUser} />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            {user?.is_superuser ? (
              <AdminDashboard />
            ) : (
              <UserDashboard />
            )}
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/:id"
        element={
          <ProtectedRoute>
            <EmployeeProfile />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;