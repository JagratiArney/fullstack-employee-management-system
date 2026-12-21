
import { useState, useEffect } from "react";
import api from "../services/api";
import logout from "../utils/logout";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

const UserDashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [nextPage, setNextPage] = useState(null);
    const [prevPage, setPrevPage] = useState(null);
    const [loading, setLoading] = useState(false);

    const [showEdit, setShowEdit] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    const navigate = useNavigate();

    const fetchEmployees = async (url = "employees/") => {
        try {
            setLoading(true);

            const res = await api.get(url);

            setEmployees(res.data.results || []);
            setNextPage(res.data.next);
            setPrevPage(res.data.previous);

        } catch (err) {
            console.error("Error fetching employees:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const employee = employees[0];

    const openEditForm = () => {
        if (!employee) return;

        setFormData({
            name: employee.name || "",
            email: employee.email || ""
        });

        setError("");
        setShowEdit(true);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!employee) return;

        try {
            setSaving(true);
            setError("");

            await api.patch(`employees/${employee.id}/`, {
                name: formData.name,
                email: formData.email
            });

            setShowEdit(false);
            await fetchEmployees();

            alert("Profile updated successfully!");

        } catch (err) {
            console.error("Profile update error:", err);

            const data = err.response?.data;

            if (data?.email) {
                setError("This email address is already being used.");
            } else if (data?.name) {
                setError(data.name[0]);
            } else {
                setError("Unable to update profile. Please try again.");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="user-layout">

            {/* SIDEBAR */}

            <aside className="user-sidebar">

                <div className="user-brand">
                    <div className="user-logo">EMS</div>
                    <span>Employee Portal</span>
                </div>

                <div className="user-menu">

                    <p className="user-menu-heading">MY WORKSPACE</p>

                    <div className="user-menu-item active">
                        <span>▦</span>
                        Dashboard
                    </div>

                    <div
                        className="user-menu-item"
                        onClick={openEditForm}
                        style={{ cursor: "pointer" }}
                    >
                        <span>♙</span>
                        My Profile
                    </div>

                </div>

                <div className="user-sidebar-bottom">

                    <div className="user-sidebar-profile">
                        <div className="user-avatar">
                            {employee?.name?.charAt(0).toUpperCase() || "E"}
                        </div>

                        <div>
                            <strong>{employee?.name || "Employee"}</strong>
                            <small>Team Member</small>
                        </div>
                    </div>

                    <button
                        className="user-logout"
                        onClick={() => logout(navigate)}
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}

            <main className="user-main">

                <header className="user-header">

                    <div>
                        <span className="user-welcome-label">
                            EMPLOYEE WORKSPACE
                        </span>

                        <h1>Welcome to Your Dashboard!</h1>

                        <p>
                            View employee information and stay connected
                            with your organization.
                        </p>
                    </div>

                    <div className="user-header-icon">
                        ♙
                    </div>

                </header>

                {/* WELCOME CARD */}

                <section className="user-welcome-card">

                    <div>
                        <span>YOUR WORKSPACE</span>

                        <h2>Manage your professional journey.</h2>

                        <p>
                            Access employee information and stay updated
                            with your workplace.
                        </p>
                    </div>

                    <div className="welcome-decoration">
                        EMS
                    </div>

                </section>

                {/* MY PROFILE */}

                <section className="user-employee-section">

                    <div className="user-section-heading">
                        <div>
                            <h2>My Profile</h2>
                            <p>View and update your personal information.</p>
                        </div>

                        <button
                            className="profile-edit-button"
                            onClick={openEditForm}
                            disabled={!employee}
                        >
                            ✎ Edit Profile
                        </button>
                    </div>

                    {employee ? (
                        <div className="employee-profile-details">

                            <div>
                                <small>Full Name</small>
                                <strong>{employee.name}</strong>
                            </div>

                            <div>
                                <small>Email Address</small>
                                <strong>{employee.email}</strong>
                            </div>

                            <div>
                                <small>Department</small>
                                <strong>{employee.department}</strong>
                            </div>

                            <div>
                                <small>Salary</small>
                                <strong>₹{employee.salary}</strong>
                            </div>

                        </div>
                    ) : (
                        <p>
                            {loading
                                ? "Loading your profile..."
                                : "No employee profile linked to your account."}
                        </p>
                    )}

                </section>

                {/* EMPLOYEE DIRECTORY */}

                <section className="user-employee-section">

                    <div className="user-section-heading">
                        <div>
                            <h2>Employee Directory</h2>
                            <p>
                                Employee information available in the organization.
                            </p>
                        </div>
                    </div>

                    <div className="user-table-wrapper">

                        <table className="user-table">

                            <thead>
                                <tr>
                                    <th>EMPLOYEE NAME</th>
                                    <th>EMAIL ADDRESS</th>
                                    <th>DEPARTMENT</th>
                                    <th>SALARY</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="user-table-message">
                                            Loading employees...
                                        </td>
                                    </tr>

                                ) : employees.length > 0 ? (

                                    employees.map((emp) => (
                                        <tr key={emp.id}>
                                            <td className="user-employee-name">
                                                {emp.name}
                                            </td>

                                            <td>{emp.email}</td>

                                            <td>
                                                <span className="user-department-badge">
                                                    {emp.department}
                                                </span>
                                            </td>

                                            <td className="user-salary">
                                                ₹{emp.salary}
                                            </td>
                                        </tr>
                                    ))

                                ) : (
                                    <tr>
                                        <td colSpan="4" className="user-table-message">
                                            No employees found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION */}

                    <div className="user-pagination">

                        <button
                            onClick={() => prevPage && fetchEmployees(prevPage)}
                            disabled={!prevPage}
                        >
                            ← Previous
                        </button>

                        <span>Page Navigation</span>

                        <button
                            onClick={() => nextPage && fetchEmployees(nextPage)}
                            disabled={!nextPage}
                        >
                            Next →
                        </button>

                    </div>

                </section>

                <footer className="user-footer">
                    © 2026 Employee Management System. All rights reserved.
                </footer>

            </main>

            {/* EDIT PROFILE MODAL */}

            {showEdit && (
                <div className="profile-modal-overlay">

                    <div className="profile-modal">

                        <h2>Edit My Profile</h2>

                        <p>Update your name and email address.</p>

                        <form onSubmit={handleUpdate}>

                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label>Department</label>

                            <input
                                type="text"
                                value={employee?.department || ""}
                                disabled
                            />

                            <label>Salary</label>

                            <input
                                type="text"
                                value={`₹${employee?.salary || 0}`}
                                disabled
                            />

                            {error && (
                                <p className="profile-error">{error}</p>
                            )}

                            <div className="profile-modal-actions">

                                <button
                                    type="button"
                                    onClick={() => setShowEdit(false)}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
};

export default UserDashboard;
