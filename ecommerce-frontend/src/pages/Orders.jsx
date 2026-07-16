import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api.js";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const token =
                localStorage.getItem("token");

            const res = await fetch(
                `${API_URL}/orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.status === 401) {
                localStorage.removeItem(
                    "token"
                );
                navigate("/");
                return;
            }

            const data = await res.json();
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return new Date(
            date
        ).toLocaleString();
    };

    if (loading) {
        return <h2>Loading orders...</h2>;
    }

    return (
        <div className="orders-page">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <h3>No orders yet</h3>
            ) : (
                orders.map((order) => (
                    <div
                        key={order.id}
                        className="order-card"
                    >
                        <h3>
                            Order #{order.id}
                        </h3>

                        <p>
                            Total: ₹{" "}
                            {
                                order.total_amount
                            }
                        </p>

                        <p>
                            Status:{" "}
                            {order.status}
                        </p>

                        <p>
                            Date:{" "}
                            {formatDate(
                                order.created_at
                            )}
                        </p>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;