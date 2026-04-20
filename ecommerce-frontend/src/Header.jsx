import { useNavigate } from "react-router-dom";

const Header = ({ cart }) => {
  const navigate = useNavigate();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="header">

      <div className="logo" onClick={() => navigate("/products")}>
        <h2>ShopCraft</h2>
      </div>

      <div className="icons">
        <ul>

          <li onClick={() => navigate("/products")}>
            <h2>Products</h2>
          </li>

          <li onClick={() => navigate("/cart")}>
            <h2>Cart ({totalItems})</h2>
          </li>

          <li onClick={() => navigate("/orders")}>
            <h2>My Orders</h2>
          </li>

          <li onClick={handleLogout}>
            <h2>Logout</h2>
          </li>

        </ul>
      </div>

    </div>
  );
};

export default Header;