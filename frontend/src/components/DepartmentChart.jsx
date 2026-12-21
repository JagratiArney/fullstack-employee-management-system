import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DepartmentChart = ({ employees }) => {

    // Department count
    const deptCount = {};

    employees.forEach(emp => {
        const dept = emp.department;
        deptCount[dept] = (deptCount[dept] || 0) + 1;
    });

    const data = {
        labels: Object.keys(deptCount),
        datasets: [
            {
                label: "Employees by Department",
                data: Object.values(deptCount),
                backgroundColor: [
                    "#2563eb",
                    "#16a34a",
                    "#f59e0b",
                    "#ef4444",
                    "#9333ea",
                    "#06b6d4"
                ]
            }
        ]
    };

    return (
        <div style={{ width: "200px", marginTop: "15px" }}>
            <h3>Department Distribution</h3>
            <Pie data={data} />
        </div>
    );
};

export default DepartmentChart;