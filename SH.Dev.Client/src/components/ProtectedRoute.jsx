
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute() {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return (
            <LoadingSpinner message="Checking authentication..." />
        );
    }

    if (!isAuthenticated || !user?.roles?.includes("Admin")) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}
