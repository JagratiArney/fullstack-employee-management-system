import { useNavigate } from "react-router-dom";
import logout from "../utils/logout";

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <div style={styles.navbar}>
            <h2>Employee Management System</h2>

            <button
                onClick={() => logout(navigate)}
                style={styles.logoutBtn}
            >
                Logout
            </button>
        </div>
    );
};