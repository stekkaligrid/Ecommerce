import { useEffect, useState } from "react";
import {
    Routes,
    Route,
    useLocation,
    useNavigate,
} from "react-router-dom";

import "./styles/App.css";
import { API_URL } from "./api.js";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import PrivateRoute from "./components/PrivateRoute";

import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Login from "./pages/Login";
import Orders from "./pages/Orders";


function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [showFilters, setShowFilters] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const hideHeader = location.pathname === "/";

    useEffect(() => {
        fetch(`${API_URL}/products`)
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);

    const loadCart = async () => {
        const token = localStorage.getItem("token");

        if (!token) return;

        const res = await fetch(`${API_URL}/cart`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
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

    const addToCart = async (product, quantity, size) => {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API_URL}/cart/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                product_id: product.id,
                quantity,
                size,
            }),
        });

        if (res.status === 401) {
            localStorage.removeItem("token");
            navigate("/");
            return;
        }

        await loadCart();
        alert("Item added to cart");
    };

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

                                    <div className="filter-box">
                                        <h3
                                            onClick={() =>
                                                setShowFilters(
                                                    !showFilters
                                                )
                                            }
                                        >
                                            Filters
                                        </h3>

                                        {showFilters && (
                                            <div className="filter-dropdown">
                                                {[
                                                    "all",
                                                    "shirts",
                                                    "phones",
                                                    "headphones",
                                                ].map((category) => (
                                                    <p
                                                        key={category}
                                                        onClick={() => {
                                                            setSelectedCategory(category);
                                                            setShowFilters(false);
                                                        }}
                                                    >
                                                        {category}
                                                    </p>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="cards">
                                    {filteredProducts.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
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
                            <Checkout
                                cart={cart}
                                setCart={setCart}
                            />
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