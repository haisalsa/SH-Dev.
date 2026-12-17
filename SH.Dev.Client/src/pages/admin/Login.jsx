
import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";
import useAuth from "../../hooks/useAuth";

export default function Login() {
    const navigate = useNavigate();

    const {
        login,
        loading,
        isAuthenticated
    } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        if (submitting)
            return;

        setSubmitting(true);
        setError("");

        try {
            await login(email, password);

            navigate("/admin/dashboard", {
                replace: true
            });
        } catch (err) {
            if (err.response?.status === 401) {
                setError("Invalid email or password.");
            } else {
                setError(
                    "Unable to log in. Please try again."
                );
            }
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="admin-login-page">
                <div className="spinner-border text-primary" />
            </div>
        );
    }

    if (isAuthenticated) {
        return (
            <Navigate
                to="/admin/dashboard"
                replace
            />
        );
    }

    return (
        <div className="admin-login-page">
            <div className="admin-login-card custom-card p-4">

                <div className="text-center mb-4">
                    <Lock size={36} className="text-primary mb-3" />

                    <h2>Admin Login</h2>

                    <p className="text-muted-custom">
                        Sign in to manage your portfolio.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            className="form-control portfolio-input"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="username"
                            disabled={submitting}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>

                        <div className="input-group">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className="form-control portfolio-input"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                                disabled={submitting}
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={submitting}
                    >
                        {submitting
                            ? "Signing in..."
                            : "Sign In"
                        }
                    </button>

                </form>

                <Link
                    to="/"
                    className="d-flex align-items-center justify-content-center gap-2 mt-4"
                >
                    <ArrowLeft size={16} />
                    Back to Portfolio
                </Link>

            </div>
        </div>
    );
}
