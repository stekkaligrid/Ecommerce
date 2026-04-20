import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="card">

      {/* IMAGE */}
      <img
        src={`http://localhost:8000/images/${product.image}`}
        alt={product.title}
      />

      {/* CONTENT */}
      <div className="card-content">

        <h3>{product.title}</h3>

        <p className="card-content-description">
          {product.description}
        </p>

        <h4>₹ {product.price}</h4>

        <p>
          {product.stock > 0
            ? `In Stock (${product.stock})`
            : "Out of Stock"}
        </p>

        <button
          onClick={() =>
            navigate(`/product/${product.id}`)
          }
          disabled={product.stock === 0}
        >
          {product.stock > 0
            ? "View Product"
            : "Unavailable"}
        </button>

      </div>

    </div>
  );
};

export default ProductCard;