import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly }) => {
    const token = localStorage.getItem("access_token");
    const isAdmin = localStorage.getItem("is_superuser") === "true";

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (adminOnly && !isAdmin) {
        return <Navigate to="/dashboard" />;
    }

    return children;
};

export default ProtectedRoute;