import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = ({ addToCart }) => {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [size, setSize] = useState("M");
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        fetch(
            `http://localhost:8000/products/${id}`
        )
            .then((res) => {
                if (!res.ok) {
                    throw new Error(
                        "Product not found"
                    );
                }

                return res.json();
            })
            .then((data) => setProduct(data))
            .catch((err) => {
                console.error(err);
                setProduct(null);
            })
            .finally(() =>
                setLoading(false)
            );
    }, [id]);

    const handleAddToCart = async () => {
        try {
            setAdding(true);

            await addToCart(
                product,
                quantity,
                size
            );
        } finally {
            setAdding(false);
        }
    };

    const decreaseQuantity = () => {
        setQuantity((current) =>
            Math.max(1, current - 1)
        );
    };

    const increaseQuantity = () => {
        setQuantity((current) =>
            Math.min(
                product.stock,
                current + 1
            )
        );
    };

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <div className="product-detail">
            <div className="product-detail-container">
                <div className="product-image">
                    <img
                        src={`http://localhost:8000/images/${product.image}`}
                        width="350"
                        alt={product.title}
                    />
                </div>

                <div className="product-info">
                    <h2>{product.title}</h2>

                    <h3>
                        {product.description}
                    </h3>

                    <h2 className="price">
                        ₹ {product.price}
                    </h2>

                    <h4>
                        Stock: {product.stock}
                    </h4>

                    <div className="size-container">
                        <p>
                            Select Your Size:
                        </p>

                        {[
                            "S",
                            "M",
                            "L",
                            "XL",
                        ].map((itemSize) => (
                            <button
                                key={itemSize}
                                className={
                                    size ===
                                    itemSize
                                        ? "size-btn active"
                                        : "size-btn"
                                }
                                onClick={() =>
                                    setSize(
                                        itemSize
                                    )
                                }
                            >
                                {itemSize}
                            </button>
                        ))}
                    </div>

                    <div className="quantity-container">
                        <p>Quantity:</p>

                        <button
                            onClick={
                                decreaseQuantity
                            }
                        >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            onClick={
                                increaseQuantity
                            }
                        >
                            +
                        </button>
                    </div>

                    <div className="product-detail-button">
                        <button
                            onClick={
                                handleAddToCart
                            }
                            disabled={adding}
                        >
                            {adding
                                ? "Adding..."
                                : "Add to Cart"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;