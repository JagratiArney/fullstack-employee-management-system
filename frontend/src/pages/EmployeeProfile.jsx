import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

const EmployeeProfile = () => {

    const { id } = useParams();
    const [employee, setEmployee] = useState(null);

    useEffect(() => {
        fetchEmployee();
    }, []);

    const fetchEmployee = async () => {
        try {
            const res = await api.get(`employees/${id}/`);
            setEmployee(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    if (!employee) return <h3>Loading...</h3>;

    return (
        <div style={{ padding: "30px" }}>
            <h2>Employee Profile</h2>

            <div style={{
                border: "1px solid #ddd",
                padding: "20px",
                width: "400px",
                marginTop: "20px"
            }}>
                <p><b>Name:</b> {employee.name}</p>
                <p><b>Email:</b> {employee.email}</p>
                <p><b>Department:</b> {employee.department}</p>
                <p><b>Salary:</b> ₹ {employee.salary}</p>
            </div>
        </div>
    );
};

export default EmployeeProfile;