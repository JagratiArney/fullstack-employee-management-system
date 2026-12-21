
import { useState, useEffect } from "react";
import EmployeeForm from "./EmployeeForm";
import api from "../services/api";
import DashboardCards from "../components/DashboardCards";
import logout from "../utils/logout";
import { useNavigate, Link } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [nextPage, setNextPage] = useState(null);
    const [prevPage, setPrevPage] = useState(null);
    const [sortBy, setSortBy] = useState("");
    const [department, setDepartment] = useState("");
    const [loading, setLoading] = useState(false);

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

    const applyFilters = (searchValue = search, dept = department, sort = sortBy) => {
        const params = new URLSearchParams();

        if (searchValue.trim()) {
            params.set("search", searchValue.trim());
        }

        if (dept) {
            params.set("department", dept);
        }

        if (sort) {
            params.set("ordering", sort);
        }

        const query = params.toString();

        fetchEmployees(query ? `employees/?${query}` : "employees/");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        applyFilters();
    };

    const deleteEmployee = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`employees/${id}/`);
            fetchEmployees();
        } catch (error) {
            console.error("Delete failed:", error);
            alert("Unable to delete employee.");
        }
    };

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedEmployee(null);
    };

    return (
        <div className="admin-layout">

            {/* SIDEBAR */}

            <aside className="admin-sidebar">

                <div className="admin-brand">
                    <div className="admin-logo">EMS</div>
                    <span>Employee Portal</span>
                </div>

                <div className="sidebar-menu">

                    <p className="sidebar-heading">MAIN MENU</p>

                    <div className="sidebar-item active">
                        <span>▦</span>
                        Dashboard
                    </div>

                    <div className="sidebar-item">
                        <span>♙</span>
                        Employees
                    </div>

                    <div className="sidebar-item">
                        <span>▤</span>
                        Reports
                    </div>

                </div>

                <div className="sidebar-bottom">
                    <div className="admin-profile">
                        <div className="admin-avatar">A</div>

                        <div>
                            <strong>Administrator</strong>
                            <small>Superuser</small>
                        </div>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={() => logout(navigate)}
                    >
                        ↪ Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}

            <main className="admin-main">

                {/* TOP HEADER */}

                <header className="admin-header">

                    <div>
                        <h1>Dashboard Overview</h1>
                        <p>Manage your employees and organization.</p>
                    </div>

                    <button
                        className="header-add-btn"
                        onClick={() => setShowForm(true)}
                    >
                        + Add Employee
                    </button>

                </header>

                {/* DASHBOARD STATISTICS */}

                <section className="stats-section">
                    <DashboardCards />
                </section>

                {/* EMPLOYEE SECTION */}

                <section className="employee-section">

                    <div className="employee-section-heading">

                        <div>
                            <h2>Employee Management</h2>
                            <p>View and manage all employee records.</p>
                        </div>

                    </div>

                    {/* SEARCH AND FILTER */}

                    <form
                        className="employee-toolbar"
                        onSubmit={handleSearch}
                    >

                        <div className="admin-search">
                            <span>⌕</span>

                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={department}
                            onChange={(e) => {
                                const value = e.target.value;
                                setDepartment(value);
                                applyFilters(search, value, sortBy);
                            }}
                        >
                            <option value="">All Departments</option>
                            <option value="IT">IT</option>
                            <option value="HR">HR</option>
                            <option value="Finance">Finance</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                            <option value="Manager">Manager</option>
                            <option value="Tech">Tech</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => {
                                const value = e.target.value;
                                setSortBy(value);
                                applyFilters(search, department, value);
                            }}
                        >
                            <option value="">Sort By</option>
                            <option value="name">Name (A-Z)</option>
                            <option value="-name">Name (Z-A)</option>
                            <option value="salary">Salary Low to High</option>
                            <option value="-salary">Salary High to Low</option>
                        </select>

                        <button type="submit" className="search-btn">
                            Search
                        </button>

                    </form>

                    {/* EMPLOYEE TABLE */}

                    <div className="employee-table-wrapper">

                        <table className="employee-table">

                            <thead>
                                <tr>
                                    <th>EMPLOYEE</th>
                                    <th>EMAIL ADDRESS</th>
                                    <th>DEPARTMENT</th>
                                    <th>SALARY</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="5" className="table-message">
                                            Loading employees...
                                        </td>
                                    </tr>

                                ) : employees.length > 0 ? (

                                    employees.map((emp) => (

                                        <tr key={emp.id}>

                                            <td>
                                                <Link
                                                    to={`/employee/${emp.id}`}
                                                    className="employee-name"
                                                >
                                                    {emp.name}
                                                </Link>
                                            </td>

                                            <td>{emp.email}</td>

                                            <td>
                                                <span className="department-badge">
                                                    {emp.department}
                                                </span>
                                            </td>

                                            <td className="salary-cell">
                                                ₹{emp.salary}
                                            </td>

                                            <td>
                                                <div className="action-buttons">

                                                    <button
                                                        className="edit-btn"
                                                        onClick={() => handleEdit(emp)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="delete-btn"
                                                        onClick={() => deleteEmployee(emp.id)}
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="5" className="table-message">
                                            No employees found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION */}

                    <div className="pagination">

                        <button
                            disabled={!prevPage}
                            onClick={() => prevPage && fetchEmployees(prevPage)}
                        >
                            ← Previous
                        </button>

                        <span>Page Navigation</span>

                        <button
                            disabled={!nextPage}
                            onClick={() => nextPage && fetchEmployees(nextPage)}
                        >
                            Next →
                        </button>

                    </div>

                </section>

            </main>

            {/* ADD / EDIT EMPLOYEE MODAL */}

            {showForm && (

                <div className="admin-modal">

                    <div className="admin-modal-content">

                        <button
                            className="modal-close"
                            onClick={closeForm}
                        >
                            ×
                        </button>

                        <EmployeeForm
                            selectedEmployee={selectedEmployee}
                            refreshEmployees={() => fetchEmployees()}
                            clearSelection={() => setSelectedEmployee(null)}
                        />

                    </div>

                </div>

            )}

        </div>
    );
};

export default AdminDashboard;
