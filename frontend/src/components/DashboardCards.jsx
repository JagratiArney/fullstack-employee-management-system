import React, { useEffect, useState } from "react";
import api from "../services/api";

const DashboardCards = () => {
    const [stats, setStats] = useState({
        total_employees: 0,
        total_departments: 0,
        total_salary: 0,
        highest_salary: 0,
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get("dashboard-stats/");
            setStats(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h3>Total Employees</h3>
                <p>{stats.total_employees}</p>
            </div>

            <div style={styles.card}>
                <h3>Total Departments</h3>
                <p>{stats.total_departments}</p>
            </div>

            <div style={styles.card}>
                <h3>Total Salary</h3>
                <p>₹ {stats.total_salary}</p>
            </div>

            <div style={styles.card}>
                <h3>Highest Salary</h3>
                <p>₹ {stats.highest_salary}</p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(5px, 1fr))",
        gap: "5px",
        marginBottom: "5px",
    },
    card: {
        background: "#1e293b",
        color: "white",
        padding: "5px",
        borderRadius: "5px",
        textAlign: "center",
    },
};

export default DashboardCards;