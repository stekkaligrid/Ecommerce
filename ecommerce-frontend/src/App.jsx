import { useEffect, useState } from "react";
import "./App.css";

import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Header from "./header";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Login from "./pages/login";
import PrivateRoute from "./PrivateRoute";
import Orders from "./pages/Orders";


function App() {

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  /* FILTER STATES */
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const hideHeader = location.pathname === "/";


  // -------------------------
  // PRODUCTS
  // -------------------------
  useEffect(() => {
    fetch("http://localhost:8000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);


  // -------------------------
  // LOAD CART
  // -------------------------
  const loadCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) return;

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


  useEffect(() => {
    loadCart();
  }, []);


  // -------------------------
  // ADD TO CART
  // -------------------------
  const addToCart = async (product, quantity, size) => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8000/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        product_id: product.id,
        quantity,
        size
      })
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      navigate("/");
      return;
    }

    await loadCart();
    alert("Item added to cart");
  };


  /* FILTER PRODUCTS */
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );


  return (
    <>
      {!hideHeader && <Header cart={cart} />}

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/products"
          element={
            <PrivateRoute>

              <div className="container">

                <div className="title">

                  <h2>Discover</h2>

                  {/* FILTERS */}
                  <div className="filter-box">

                    <h3
                      onClick={() =>
                        setShowFilters(!showFilters)
                      }
                    >
                      Filters
                    </h3>

                    {showFilters && (
                      <div className="filter-dropdown">

                        <p
                          onClick={() => {
                            setSelectedCategory("all");
                            setShowFilters(false);
                          }}
                        >
                          All
                        </p>

                        <p
                          onClick={() => {
                            setSelectedCategory("shirts");
                            setShowFilters(false);
                          }}
                        >
                          Shirts
                        </p>

                        <p
                          onClick={() => {
                            setSelectedCategory("phones");
                            setShowFilters(false);
                          }}
                        >
                          Phones
                        </p>

                        <p
                          onClick={() => {
                            setSelectedCategory("headphones");
                            setShowFilters(false);
                          }}
                        >
                          Headphones
                        </p>

                      </div>
                    )}

                  </div>

                </div>


                <div className="cards">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                    />
                  ))}
                </div>

              </div>

            </PrivateRoute>
          }
        />

        <Route
          path="/product/:id"
          element={
            <PrivateRoute>
              <ProductDetail addToCart={addToCart} />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart cart={cart} setCart={setCart} />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout cart={cart} setCart={setCart} />
            </PrivateRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <Orders />
            </PrivateRoute>
          }
        />

        <Route
          path="/success"
          element={
            <PrivateRoute>
              <Success />
            </PrivateRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;