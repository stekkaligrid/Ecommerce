import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api.js";

const Checkout = ({ cart, setCart }) => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        address: "",
        phone: "",
    });

    const [loading, setLoading] = useState(false);

    const totalPrice = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    const handleChange = (event) => {
        const { name, value } =
            event.target;

        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
    };

    const handleOrder = async () => {
        if (cart.length === 0) {
            alert("Your cart is empty");
            return;
        }

        if (
            !form.name ||
            !form.address ||
            !form.phone
        ) {
            alert(
                "Please fill all details"
            );
            return;
        }

        try {
            setLoading(true);

            const token =
                localStorage.getItem(
                    "token"
                );

            const res = await fetch(
                `${API_URL}/checkout`,
                {
                    method: "POST",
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

            const data =
                await res.json();

            if (!res.ok) {
                throw new Error(
                    data.detail ||
                        "Checkout failed"
                );
            }

            alert(
                `Order placed successfully 🎉
                  Order ID: ${data.order_id}`
            );

            setCart([]);
            navigate("/success");
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            <div className="checkout-summary">
                {cart.map((item) => (
                    <div key={item.id}>
                        <p>
                            {item.title} (
                            {item.size}) ×{" "}
                            {item.quantity}
                        </p>

                        <p>
                            ₹{" "}
                            {item.price *
                                item.quantity}
                        </p>
                    </div>
                ))}
            </div>

            <h2>Total: ₹{totalPrice}</h2>

            <div className="checkout-form">
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={
                        handleChange
                    }
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={
                        handleChange
                    }
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={
                        handleChange
                    }
                />
            </div>

            <button
                className="place-order"
                onClick={handleOrder}
                disabled={loading}
            >
                {loading
                    ? "Placing Order..."
                    : "Place Order"}
            </button>
        </div>
    );
};

export default Checkout;