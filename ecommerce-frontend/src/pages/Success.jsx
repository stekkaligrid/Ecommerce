import { useNavigate } from "react-router-dom";

const Success = () => {
    const navigate = useNavigate();

    const handleContinueShopping = () => {
        navigate("/products");
    };

    const handleViewOrders = () => {
        navigate("/orders");
    };

    return (
        <div className="success-page">
            <div className="success-box">
                <h1>
                    🎉 Order Placed Successfully!
                </h1>

                <p>
                    Your order has been
                    confirmed.
                </p>

                <p>
                    It will be delivered
                    soon.
                </p>

                <div className="success-buttons">
                    <button
                        onClick={
                            handleContinueShopping
                        }
                    >
                        Continue Shopping
                    </button>

                    <button
                        onClick={handleViewOrders}
                    >
                        My Orders
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Success;