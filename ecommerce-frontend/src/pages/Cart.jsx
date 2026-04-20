import { useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();


  // -------------------------
  // TOTAL PRICE
  // -------------------------
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  // -------------------------
  // LOAD CART AGAIN
  // -------------------------
  const loadCart = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8000/cart", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      navigate("/");
      return;
    }

    const data = await res.json();
    setCart(data);
  };


  // -------------------------
  // REMOVE ITEM
  // -------------------------
  const removeItem = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8000/cart/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      navigate("/");
      return;
    }

    await loadCart();
  };


  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>Your Cart</h1>
      </div>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">

              <div className="cart-image">
                <img
                  src={`http://localhost:8000/images/${item.image}`}
                  width="80"
                  alt={item.title}
                />
              </div>

              <div className="cart-description">
                <h2>{item.title}</h2>
                <h4>Size: {item.size}</h4>
                <h4>Quantity: {item.quantity}</h4>
                <h4 className="cart-price">
                  Price: ₹ {item.price * item.quantity}
                </h4>
              </div>

              <div className="cart-button">

                <button onClick={() => removeItem(item.id)}>
                  Remove
                </button>

                <button
                  onClick={() =>
                    navigate(`/product/${item.product_id}`)
                  }
                >
                  View Product
                </button>

              </div>

            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>

          <div className="checkout">
            <button onClick={() => navigate("/checkout")}>
              Check Out
            </button>
          </div>
        </>
      )}

    </div>
  );
};

export default Cart;