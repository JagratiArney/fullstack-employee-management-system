
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

const Login = ({ setUser }) => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const username = e.target.username.value;
        const password = e.target.password.value;

        try {
            const res = await api.post("token/", {
                username,
                password
            });

            localStorage.setItem("access_token", res.data.access);
            localStorage.setItem("refresh_token", res.data.refresh);

            const me = await api.get("me/");

            localStorage.setItem(
                "is_superuser",
                me.data.is_superuser
            );

            setUser(me.data);
            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.status === 401
                    ? "Invalid username or password."
                    : "Unable to login. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Left Branding Section */}
            <div className="login-left">

                <div className="brand">
                    <div className="brand-icon">EMS</div>
                    <span>Employee Management System</span>
                </div>

                <div className="welcome-content">
                    <span className="welcome-tag">
                        WORK SMARTER. GROW FASTER.
                    </span>

                    <h1>
                        Manage your team.
                        <br />
                        <span>Achieve more.</span>
                    </h1>

                    <p>
                        A smarter way to manage employees,
                        organize teams and keep your workplace
                        running smoothly.
                    </p>

                    <div className="feature-list">
                        <div>✓ Employee Management</div>
                        <div>✓ Secure Login & Authentication</div>
                        <div>✓ Easy Team Management</div>
                    </div>
                </div>

                <div className="login-footer">
                    © 2026 Employee Management System
                </div>

            </div>

            {/* Right Login Section */}
            <div className="login-right">

                <div className="login-box">

                    <div className="mobile-brand">
                        <div className="brand-icon">EMS</div>
                        <span>Employee Management System</span>
                    </div>

                    <div className="login-heading">
                        <span className="login-label">
                            WELCOME BACK
                        </span>

                        <h2>Sign in to your account</h2>

                        <p>
                            Enter your credentials to access your dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="form-group">
                            <label htmlFor="username">
                                Username
                            </label>

                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Enter your username"
                                autoComplete="username"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="password-wrapper">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In →"}
                        </button>

                    </form>

                    <div className="login-security">
                        <span>🔒</span>
                        Your account is protected with secure authentication.
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;
