import { useState, useEffect } from "react";
import api from "../services/api";

const EmployeeForm = ({
    selectedEmployee,
    refreshEmployees,
    clearSelection,
}) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    });

    // 🔥 When editing, auto-fill form
    useEffect(() => {
        if (selectedEmployee) {
            setFormData({
                name: selectedEmployee.name || "",
                email: selectedEmployee.email || "",
                department: selectedEmployee.department || "",
                salary: selectedEmployee.salary || "",
            });
        }
    }, [selectedEmployee]);

    // 🔥 Handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // 🔥 Handle submit (Add or Update)
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (selectedEmployee) {
                // UPDATE
                await api.put(
                    `/employees/${selectedEmployee.id}/`,
                    formData
                );
            } else {
                // CREATE
                await api.post("/employees/", formData);
            }

            // Clear form
            setFormData({
                name: "",
                email: "",
                department: "",
                salary: "",
            });

            // Refresh table
            refreshEmployees();

            // Clear edit mode
            if (clearSelection) clearSelection();

        } catch (err) {
            console.log("FULL ERROR:", err.response?.data);
            alert(JSON.stringify(err.response?.data));
        }
    };

    return (
        <div style={styles.container}>
            <h3>{selectedEmployee ? "Edit Employee" : "Add Employee"}</h3>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    style={styles.input}
                >
                    <option value="">Department</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Manager">Manager</option>
                    <option value="Tech">Tech</option>
                </select>

                <input
                    name="salary"
                    type="number"
                    placeholder="Salary (₹)"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <div style={{ display: "flex", gap: "10px" }}>
                    <button type="submit" style={styles.button}>
                        {selectedEmployee ? "Update" : "Add"}
                    </button>

                    {selectedEmployee && (
                        <button
                            type="button"
                            onClick={() => {
                                setFormData({
                                    name: "",
                                    email: "",
                                    department: "",
                                    salary: "",
                                });
                                clearSelection();
                            }}
                            style={styles.cancelBtn}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: "#f8fafc",
        padding: "20px",
        borderRadius: "8px",
        marginTop: "20px",
    },
    form: {
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
    },
    input: {
        padding: "10px",
        flex: "1 1 200px",
        borderRadius: "5px",
        border: "1px solid #ccc",
        fontSize: "14px"
    },
    button: {
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        padding: "8px 15px",
        cursor: "pointer",
        borderRadius: "4px",
    },
    cancelBtn: {
        backgroundColor: "#6b7280",
        color: "white",
        border: "none",
        padding: "8px 15px",
        cursor: "pointer",
        borderRadius: "4px",
    },
};

export default EmployeeForm;