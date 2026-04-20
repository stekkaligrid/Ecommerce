import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");

  const [adding, setAdding] = useState(false);


  // -------------------------
  // LOAD PRODUCT
  // -------------------------
  useEffect(() => {
    fetch(`http://localhost:8000/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => {
        console.error(err);
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);


  // -------------------------
  // ADD TO CART
  // -------------------------
  const handleAddToCart = async () => {
    try {
      setAdding(true);

      await addToCart(product, quantity, size);

    } finally {
      setAdding(false);
    }
  };


  // -------------------------
  // UI STATES
  // -------------------------
  if (loading) return <h2>Loading...</h2>;

  if (!product) return <h2>Product not found</h2>;


  return (
    <div className="product-detail">

      <div className="product-detail-container">

        {/* IMAGE */}
        <div className="product-image">
          <img
            src={`http://localhost:8000/images/${product.image}`}
            width="350"
            alt={product.title}
          />
        </div>


        {/* INFO */}
        <div className="product-info">

          <h2>{product.title}</h2>

          <h3>{product.description}</h3>

          <h2 className="price">₹ {product.price}</h2>

          <h4>Stock: {product.stock}</h4>


          {/* SIZE */}
          <div className="size-container">

            <p>Select Your Size:</p>

            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                className={
                  size === s
                    ? "size-btn active"
                    : "size-btn"
                }
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}

          </div>


          {/* QUANTITY */}
          <div className="quantity-container">

            <p>Quantity:</p>

            <button
              onClick={() =>
                setQuantity((q) => Math.max(1, q - 1))
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((q) =>
                  Math.min(product.stock, q + 1)
                )
              }
            >
              +
            </button>

          </div>


          {/* BUTTON */}
          <div className="product-detail-button">

            <button
              onClick={handleAddToCart}
              disabled={adding}
            >
              {adding ? "Adding..." : "Add to Cart"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetail;