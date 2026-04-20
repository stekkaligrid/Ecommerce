import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const isInStock = product.stock > 0;

    const handleNavigate = () => {
        navigate(`/product/${product.id}`);
    };

    return (
        <div className="card">
            <img
                src={`http://localhost:8000/images/${product.image}`}
                alt={product.title}
            />

            <div className="card-content">
                <h3>{product.title}</h3>

                <p className="card-content-description">
                    {product.description}
                </p>

                <h4>₹ {product.price}</h4>

                <p>
                    {isInStock
                        ? `In Stock (${product.stock})`
                        : "Out of Stock"}
                </p>

                <button
                    onClick={handleNavigate}
                    disabled={!isInStock}
                >
                    {isInStock
                        ? "View Product"
                        : "Unavailable"}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;