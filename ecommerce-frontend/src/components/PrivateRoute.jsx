import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/" />;
    }

    try {
        const decoded = jwtDecode(token);

        const currentTime =
            Date.now() / 1000;

        const isExpired =
            decoded.exp < currentTime;

        if (isExpired) {
            localStorage.removeItem(
                "token"
            );

            return (
                <Navigate to="/" />
            );
        }

        return children;
    } catch (error) {
        localStorage.removeItem("token");

        return <Navigate to="/" />;
    }
};

export default PrivateRoute;