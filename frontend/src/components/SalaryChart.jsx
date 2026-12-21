import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

const SalaryChart = ({ employees }) => {

    const data = {
        labels: employees.map(emp => emp.name),
        datasets: [
            {
                label: "Employee Salary",
                data: employees.map(emp => emp.salary),
                backgroundColor: "rgba(37, 99, 235, 0.7)"
            }
        ]
    };

    return (
        <div style={{ width: "100%", maxWidth: "500px", marginTop: "30px" }}>
            <h3>Salary Chart</h3>
            <Bar data={data} />
        </div>
    );
};

export default SalaryChart;