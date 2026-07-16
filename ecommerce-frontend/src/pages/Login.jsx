import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { API_URL } from "../api.js";

import "../styles/login.css";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token =
            localStorage.getItem("token");

        if (!token) {
            return;
        }

        try {
            const decoded =
                jwtDecode(token);

            const now =
                Date.now() / 1000;

            if (decoded.exp > now) {
                navigate("/products");
            } else {
                localStorage.removeItem(
                    "token"
                );
            }
        } catch {
            localStorage.removeItem(
                "token"
            );
        }
    }, [navigate]);

    const handleChange = (event) => {
        const { name, value } =
            event.target;

        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
    };

    const handleLogin = async () => {
        if (
            !form.username ||
            !form.password
        ) {
            alert(
                "Please enter username and password"
            );
            return;
        }

        try {
            setLoading(true);

            const res = await fetch(
                `${API_URL}/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",
                    },
                    body: JSON.stringify(
                        form
                    ),
                }
            );

            const data =
                await res.json();

            if (!res.ok) {
                throw new Error(
                    data.detail ||
                        "Login failed"
                );
            }

            localStorage.setItem(
                "token",
                data.access_token
            );

            alert("Login successful");
            navigate("/products");
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Login</h2>

                <input
                    name="username"
                    type="text"
                    placeholder="Username"
                    value={form.username}
                    onChange={
                        handleChange
                    }
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={
                        handleChange
                    }
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading
                        ? "Logging in..."
                        : "Login"}
                </button>
            </div>
        </div>
    );
};

export default Login;